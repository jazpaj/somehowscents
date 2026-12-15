<?php
/* =========================================================
   Order emails: builds the customer confirmation and the
   support notification from one order array, and sends both
   through Private Email (support@somehowscents.com).

   Order array shape (built server-side after payment succeeds):
   [
     'number'    => 'SH10234',
     'placed_at' => '2026-12-15T19:32:00Z',          // any strtotime() format
     'customer'  => ['first_name','last_name','email','phone','marketing' => bool],
     'ship'      => ['first_name','last_name','address1','address2','city','province','zip'],
     'method'    => ['name' => 'Standard Ground', 'eta' => '3–7 business days', 'cost' => 0],
     'items'     => [
        ['type' => 'bundle', 'qty' => 1, 'unit' => 119.99, 'picks' => ['somehow-familiar', ...]],
        ['type' => 'single', 'id' => 'somehow-untamed', 'size' => '100', 'qty' => 1, 'unit' => 128.00],
     ],
     'subtotal' => 247.99, 'shipping' => 0, 'tax' => 20.15, 'total' => 268.14,
     'payment'  => 'Visa ending in 4242',              // optional
     'note'     => '',                                 // optional customer note
   ]
   ========================================================= */
defined('SH_MAIL') or exit;
require_once __DIR__ . '/smtp.php';

const SH_PRODUCTS = [
    'somehow-familiar' => 'Somehow Familiar', 'somehow-untamed' => 'Somehow Untamed',
    'somehow-midnight' => 'Somehow Midnight', 'somehow-distant' => 'Somehow Distant',
    'somehow-forbidden' => 'Somehow Forbidden', 'somehow-after-you' => 'Somehow After You',
    'somehow-yours' => 'Somehow Yours', 'somehow-unforgettable' => 'Somehow Unforgettable',
    'somehow-in-love' => 'Somehow In Love', 'somehow-divine' => 'Somehow Divine',
];
const SH_SIZES = ['30' => '30 mL', '100' => '100 mL'];

/** Loads the private config that lives OUTSIDE public_html. */
function sh_config()
{
    $paths = [
        getenv('SH_MAIL_CONFIG') ?: null,
        dirname(__DIR__, 3) . '/somehow-private/mail-config.php',   // /home/<user>/somehow-private/
    ];
    foreach ($paths as $p) if ($p && is_file($p)) { $c = require $p; if (is_array($c)) return $c; }
    throw new RuntimeException('Mail config not found. Create somehow-private/mail-config.php next to public_html.');
}

function sh_e($s) { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_HTML5, 'UTF-8'); }
function sh_money($n) { return '$' . number_format((float)$n, 2); }
function sh_name($id) { return SH_PRODUCTS[$id] ?? 'Somehow Scents fragrance'; }
function sh_short($id) { return preg_replace('/^Somehow\s+/', '', sh_name($id)); }
function sh_img($cfg, $id) { return rtrim($cfg['site_url'], '/') . '/somehowscents-assets/email/' . (isset(SH_PRODUCTS[$id]) ? $id : 'somehow-familiar') . '.jpg'; }
function sh_asset($cfg, $file) { return rtrim($cfg['site_url'], '/') . '/' . ltrim($file, '/'); }
function sh_bottles(array $o)
{
    $n = 0;
    foreach ($o['items'] as $i) $n += ($i['type'] === 'bundle' ? 5 : 1) * (int)$i['qty'];
    return $n;
}

/** Times shown in the emails, in New York time. */
function sh_times(array $o)
{
    $tz = new DateTimeZone('America/New_York');
    $placed = (new DateTimeImmutable($o['placed_at']))->setTimezone($tz);
    $d = $placed; $added = 0;                     // dispatch by: 2 business days later
    while ($added < 2) { $d = $d->modify('+1 day'); if ((int)$d->format('N') < 6) $added++; }
    return [
        'date'        => $placed->format('M j, Y'),
        'date_time'   => $placed->format('M j, Y · g:i A') . ' ET',
        'cancel_by'   => $placed->modify('+2 hours')->format('g:i A') . ' ET',
        'dispatch_by' => $d->format('D, M j'),
    ];
}

function sh_render($template, array $vars)
{
    extract($vars);
    ob_start();
    include __DIR__ . '/templates/' . $template . '.php';
    return ob_get_clean();
}

function sh_text_lines(array $o)
{
    $out = [];
    foreach ($o['items'] as $i) {
        if ($i['type'] === 'bundle') {
            $out[] = "The Somehow Five (5 x 30 mL) x{$i['qty']} - " . sh_money($i['unit'] * $i['qty']);
            foreach ($i['picks'] as $p) $out[] = '   - ' . sh_name($p) . ' 30 mL';
        } else {
            $out[] = sh_name($i['id']) . ' ' . (SH_SIZES[$i['size']] ?? '') . " x{$i['qty']} - " . sh_money($i['unit'] * $i['qty']);
        }
    }
    return implode("\n", $out);
}

function sh_address_text(array $s)
{
    return trim("{$s['first_name']} {$s['last_name']}\n{$s['address1']}" . (!empty($s['address2']) ? "\n{$s['address2']}" : '')
        . "\n{$s['city']}, {$s['province']} {$s['zip']}\nUnited States");
}

function sh_customer_email(array $o, array $cfg)
{
    $t = sh_times($o);
    $html = sh_render('customer', compact('o', 'cfg', 't'));
    $text = "Thank you, {$o['customer']['first_name']}.\n\nYour Somehow Scents order {$o['number']} is confirmed ({$t['date']}). "
        . "We'll email you a tracking link as soon as it ships.\n\n" . sh_text_lines($o)
        . "\n\nSubtotal: " . sh_money($o['subtotal']) . "\nShipping: " . ($o['shipping'] > 0 ? sh_money($o['shipping']) : 'Free')
        . ((float)$o['tax'] > 0 ? "\nSales tax: " . sh_money($o['tax']) : "") . "\nTotal: " . sh_money($o['total']) . " USD\n\nShipping to:\n" . sh_address_text($o['ship'])
        . "\n\nDelivery: {$o['method']['name']} - ships in 1-2 business days, then arrives in {$o['method']['eta']}.\n\n"
        . "Need to change something? Reply within 2 hours of ordering, or email {$cfg['support_email']}.\n\n"
        . "Allied Industrial Ventures, LLC, doing business as Somehow Scents\n191 Vassar Rd, Poughkeepsie, NY 12603, United States";
    return [
        'to' => $o['customer']['email'],
        'to_name' => trim($o['customer']['first_name'] . ' ' . $o['customer']['last_name']),
        'subject' => "Your Somehow Scents order {$o['number']} is confirmed",
        'html' => $html, 'text' => $text,
        'reply_to' => $cfg['support_email'], 'reply_to_name' => 'Somehow Scents',
    ];
}

function sh_support_email(array $o, array $cfg)
{
    $t = sh_times($o);
    $html = sh_render('support', compact('o', 'cfg', 't'));
    $c = $o['customer'];
    $text = "New order {$o['number']} - " . sh_money($o['total']) . " - PAID\nPlaced {$t['date_time']}\n"
        . "Dispatch by {$t['dispatch_by']}. Hold before packing until {$t['cancel_by']} (2-hour change/cancel window).\n\n"
        . "PICK LIST\n" . sh_text_lines($o) . "\n\nCUSTOMER\n{$c['first_name']} {$c['last_name']}\n{$c['email']}\n" . ($c['phone'] ?? '')
        . "\n\nSHIP TO ({$o['method']['name']})\n" . sh_address_text($o['ship'])
        . (!empty($o['note']) ? "\n\nCUSTOMER NOTE\n{$o['note']}" : '')
        . "\n\nSubtotal " . sh_money($o['subtotal']) . " | Shipping " . sh_money($o['shipping']) . ((float)$o['tax'] > 0 ? " | Tax " . sh_money($o['tax']) : "") . " | Total " . sh_money($o['total']);
    return [
        'to' => $cfg['support_email'], 'to_name' => 'Somehow Scents Support',
        'subject' => "New order {$o['number']} · " . sh_money($o['total']) . " · {$c['first_name']} {$c['last_name']}",
        'html' => $html, 'text' => $text,
        'reply_to' => $c['email'], 'reply_to_name' => trim("{$c['first_name']} {$c['last_name']}"),
    ];
}

/** Sends both emails. Returns ['customer' => true|error, 'support' => true|error]. */
function sh_send_order_emails(array $o, ?array $cfg = null)
{
    $cfg = $cfg ?: sh_config();
    $res = [];
    foreach (['customer' => 'sh_customer_email', 'support' => 'sh_support_email'] as $k => $fn) {
        try { (new ShSmtp($cfg))->send($fn($o, $cfg)); $res[$k] = true; }
        catch (Throwable $e) { $res[$k] = $e->getMessage(); sh_log($cfg, "Order {$o['number']} $k email failed: " . $e->getMessage()); }
    }
    return $res;
}

function sh_log(array $cfg, $msg)
{
    $dir = $cfg['private_dir'] ?? null;
    if ($dir && is_dir($dir)) @file_put_contents($dir . '/mail.log', '[' . date('c') . "] $msg\n", FILE_APPEND | LOCK_EX);
    else error_log("[somehow-mail] $msg");
}

/** Sample order used by the test sender. */
function sh_sample_order()
{
    return [
        'number' => 'SH-TEST', 'placed_at' => date('c'),
        'customer' => ['first_name' => 'Jordan', 'last_name' => 'Rivera', 'email' => 'jordan@example.com', 'phone' => '(555) 010-0134', 'marketing' => true],
        'ship' => ['first_name' => 'Jordan', 'last_name' => 'Rivera', 'address1' => '245 Example Ave', 'address2' => 'Apt 3', 'city' => 'Brooklyn', 'province' => 'NY', 'zip' => '11201'],
        'method' => ['name' => 'Standard Ground', 'eta' => '3–7 business days', 'cost' => 0],
        'items' => [
            ['type' => 'bundle', 'qty' => 1, 'unit' => 119.99, 'picks' => ['somehow-familiar', 'somehow-midnight', 'somehow-after-you', 'somehow-yours', 'somehow-divine']],
            ['type' => 'single', 'id' => 'somehow-untamed', 'size' => '100', 'qty' => 1, 'unit' => 128.00],
        ],
        'subtotal' => 247.99, 'shipping' => 0, 'tax' => 20.15, 'total' => 268.14,
        'payment' => 'Visa ending in 4242',
        'note' => 'It’s a gift — please leave the receipt out of the box.',
    ];
}
