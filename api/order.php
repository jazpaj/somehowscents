<?php
/* =========================================================
   Place Order (test mode, no payment is taken)
   Receives the checkout details, prices the order on the
   server and sends the customer confirmation + the support
   notification through Private Email.
   ========================================================= */
define('SH_MAIL', 1);
require __DIR__ . '/lib/order-mail.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function out($code, array $body) { http_response_code($code); exit(json_encode($body)); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['ok' => false, 'error' => 'POST only']);
try { $cfg = sh_config(); } catch (Throwable $e) { out(503, ['ok' => false, 'error' => 'Email is not set up on the server.']); }

$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in)) out(400, ['ok' => false, 'error' => 'Bad request']);

$s = function ($k, $max = 120) use ($in) { return mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]/u', ' ', (string)($in[$k] ?? ''))), 0, $max); };
$email = $s('email', 254);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) out(422, ['ok' => false, 'error' => 'Invalid email']);
$first = $s('firstName', 60); $last = $s('lastName', 60);

/* Prices come from the server, not the browser */
$PRICES = ['30' => 48.00, '100' => 128.00];
$FIVE = 119.99;
$items = []; $subtotal = 0.0;
foreach (array_slice((array)($in['items'] ?? []), 0, 20) as $i) {
    $qty = max(1, min(10, (int)($i['qty'] ?? 1)));
    if (($i['type'] ?? '') === 'bundle') {
        $picks = array_values(array_intersect(array_map('strval', (array)($i['picks'] ?? [])), array_keys(SH_PRODUCTS)));
        if (count($picks) !== 5) continue;
        $items[] = ['type' => 'bundle', 'qty' => $qty, 'unit' => $FIVE, 'picks' => $picks];
        $subtotal += $FIVE * $qty;
    } else {
        $id = (string)($i['id'] ?? ''); $size = (string)($i['size'] ?? '');
        if (!isset(SH_PRODUCTS[$id], $PRICES[$size])) continue;
        $items[] = ['type' => 'single', 'id' => $id, 'size' => $size, 'qty' => $qty, 'unit' => $PRICES[$size]];
        $subtotal += $PRICES[$size] * $qty;
    }
}
if (!$items) out(422, ['ok' => false, 'error' => 'Empty order']);
$subtotal = round($subtotal, 2);
$method = ($in['shipping'] ?? '') === 'expedited'
    ? ['name' => 'Expedited Ground', 'eta' => '2–4 business days', 'cost' => 14.95]
    : ['name' => 'Standard Ground', 'eta' => '3–7 business days', 'cost' => $subtotal >= 75 ? 0 : 6.95];

/* Order number: SH10001, SH10002, ... (falls back to a random number) */
$n = 0; $dir = $cfg['private_dir'] ?? '';
if ($dir && is_writable($dir) && ($fh = fopen($dir . '/order-counter.txt', 'c+'))) {
    flock($fh, LOCK_EX);
    $n = max(10000, (int)stream_get_contents($fh)) + 1;
    ftruncate($fh, 0); rewind($fh); fwrite($fh, (string)$n); flock($fh, LOCK_UN); fclose($fh);
}
$number = 'SH' . ($n ?: random_int(10000, 99999));

$order = [
    'number' => $number, 'placed_at' => date('c'),
    'customer' => ['first_name' => $first, 'last_name' => $last, 'email' => $email, 'phone' => $s('phone', 30), 'marketing' => !empty($in['marketing'])],
    'ship' => ['first_name' => $first, 'last_name' => $last, 'address1' => $s('address1'), 'address2' => $s('address2'),
               'city' => $s('city', 80), 'province' => strtoupper($s('province', 2)), 'zip' => $s('zip', 10)],
    'method' => $method, 'items' => $items,
    'subtotal' => $subtotal, 'shipping' => $method['cost'], 'tax' => 0, 'total' => round($subtotal + $method['cost'], 2),
    'note' => '',
];

$res = sh_send_order_emails($order, $cfg);
out(200, ['ok' => true, 'number' => $number, 'emailed' => $res['customer'] === true, 'supportNotified' => $res['support'] === true]);
