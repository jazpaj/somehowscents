<?php
/* =========================================================
   Test the order emails (sample order, nothing is charged).

   Open in a browser, using the test_key from mail-config.php:
     /api/mail-test.php?key=YOUR_TEST_KEY&preview=customer   show the customer email
     /api/mail-test.php?key=YOUR_TEST_KEY&preview=support    show the support email
     /api/mail-test.php?key=YOUR_TEST_KEY&send=1             email BOTH to support@ only

   Test sends always go to the support inbox, never to a customer.
   ========================================================= */
define('SH_MAIL', 1);
require __DIR__ . '/lib/order-mail.php';
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

try { $cfg = sh_config(); }
catch (Throwable $e) { http_response_code(500); header('Content-Type: text/plain'); exit($e->getMessage()); }

$key = (string)($_GET['key'] ?? $_POST['key'] ?? '');
$tk = (string)($cfg['test_key'] ?? '');
if (strlen($tk) < 16 || stripos($tk, 'CHANGE-ME') === 0 || !hash_equals($tk, $key)) {
    http_response_code(403); header('Content-Type: text/plain'); exit('Forbidden');
}

$o = sh_sample_order();
$preview = $_GET['preview'] ?? '';
if ($preview === 'customer' || $preview === 'support') {
    $m = $preview === 'customer' ? sh_customer_email($o, $cfg) : sh_support_email($o, $cfg);
    header('Content-Type: text/html; charset=utf-8');
    exit($m['html']);
}

header('Content-Type: text/plain; charset=utf-8');
if (!empty($_GET['send']) || !empty($_POST['send'])) {
    $o['customer']['email'] = $cfg['support_email'];        // test copy of the customer email goes to support@
    $out = [];
    foreach (['customer' => sh_customer_email($o, $cfg), 'support' => sh_support_email($o, $cfg)] as $k => $m) {
        $m['to'] = $cfg['support_email'];
        $m['subject'] = '[TEST] ' . $m['subject'];
        try { (new ShSmtp($cfg))->send($m); $out[] = "$k email: sent to {$cfg['support_email']}"; }
        catch (Throwable $e) { $out[] = "$k email: FAILED - " . $e->getMessage(); sh_log($cfg, "Test $k failed: " . $e->getMessage()); }
    }
    exit(implode("\n", $out) . "\n");
}
exit("Mail setup found. Add &preview=customer, &preview=support or &send=1 to the address.\n");
