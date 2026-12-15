<?php defined('SH_MAIL') or exit; $base = rtrim($cfg['site_url'], '/'); $c = $o['customer']; $bottles = sh_bottles($o); ?>
<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title><?= sh_e('New order ' . $o['number']) ?></title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Jost:wght@400;500&display=swap" rel="stylesheet">
<style>
  body { margin: 0; padding: 0; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table, td { border-collapse: collapse; mso-table-lspace: 0; mso-table-rspace: 0; }
  img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; display: block; }
  .serif { font-family: 'Bodoni Moda', Didot, 'Bodoni 72', 'Times New Roman', Georgia, serif; }
  .sans { font-family: 'Jost', 'Helvetica Neue', Helvetica, Arial, sans-serif; }
  .mono { font-family: 'SF Mono', Menlo, Consolas, 'Courier New', monospace; }
  @media (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 20px !important; padding-right: 20px !important; }
    .col { display: block !important; width: 100% !important; box-sizing: border-box !important; }
    .col-gap { padding-top: 0 !important; padding-left: 0 !important; }
    .col-first { padding-right: 0 !important; }
    .stat { padding: 14px 10px 14px 20px !important; }
    .stat .serif { font-size: 17px !important; line-height: 22px !important; }
    .stat span:first-child { letter-spacing: .14em !important; }
    .hide-sm { display: none !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; background:#e9e5df;">

<div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#e9e5df; opacity:0;">
  Paid · <?= $bottles ?> bottles · <?= sh_e($o['method']['name']) ?> · Dispatch by <?= sh_e($t['dispatch_by']) ?> · <?= sh_e($o['ship']['city'] . ', ' . $o['ship']['province']) ?>
  &#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#e9e5df;">
<tr><td align="center" style="padding:28px 12px 40px;">

  <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; background:#ffffff; border-radius:12px; overflow:hidden;">

    <!-- Header bar -->
    <tr>
      <td class="px" style="background:#130b09; padding:18px 32px; border-bottom:1px solid #a68b5b;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td valign="middle" width="30"><img src="<?= sh_e($base) ?>/somehowscents-assets/email/logo-mark.png" width="22" alt="Somehow Scents" style="width:22px; height:auto;"></td>
            <td valign="middle" class="sans" style="padding-left:10px; font-size:11px; letter-spacing:.26em; text-transform:uppercase; color:#c9b07f;">Somehow Scents &middot; Orders</td>
            <td valign="middle" align="right" class="sans" style="font-size:12px; color:#b7ab98; white-space:nowrap;"><?= sh_e($t['date_time']) ?></td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Headline -->
    <tr>
      <td class="px" style="background:#1a120d; background-image:radial-gradient(80% 140% at 0% 0%, #3a2a1c 0%, #1a120d 70%); padding:30px 32px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
          <tr>
            <td class="sans" style="background:#2f6b45; border-radius:20px; padding:5px 12px; font-size:11px; letter-spacing:.14em; text-transform:uppercase; color:#e6f4ea; font-weight:500;">&#10003;&nbsp; Paid</td>
            <td width="8"></td>
            <td class="sans" style="border:1px solid #6d5a3e; border-radius:20px; padding:4px 12px; font-size:11px; letter-spacing:.14em; text-transform:uppercase; color:#e8dcc3;">Unfulfilled</td>
          </tr>
        </table>
        <h1 class="serif" style="margin:0; font-size:34px; line-height:40px; font-weight:400; color:#f6f1e8;">New order <span style="color:#c9b07f;"><?= sh_e($o['number']) ?></span></h1>
        <p class="sans" style="margin:8px 0 0; font-size:15px; line-height:22px; color:#cfc4b2;"><?= sh_e($c['first_name'] . ' ' . $c['last_name']) ?> placed an order for <strong style="color:#f6f1e8; font-weight:500;"><?= $bottles ?> bottle<?= $bottles === 1 ? '' : 's' ?></strong>.</p>
      </td>
    </tr>

    <!-- Stats -->
    <tr>
      <td style="background:#130b09;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="stat sans" width="33%" style="padding:16px 20px 16px 32px; border-right:1px solid #2c221a;">
              <span style="display:block; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8f826e;">Total</span>
              <span class="serif" style="display:block; margin-top:3px; font-size:22px; line-height:26px; color:#f6f1e8;"><?= sh_money($o['total']) ?></span>
            </td>
            <td class="stat sans" width="34%" style="padding:16px 20px; border-right:1px solid #2c221a;">
              <span style="display:block; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8f826e;">Dispatch by</span>
              <span class="serif" style="display:block; margin-top:3px; font-size:22px; line-height:26px; color:#e0c58f;"><?= sh_e($t['dispatch_by']) ?></span>
            </td>
            <td class="stat stat-last sans" width="33%" style="padding:16px 32px 16px 20px;">
              <span style="display:block; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8f826e;">Shipping</span>
              <span class="serif" style="display:block; margin-top:3px; font-size:22px; line-height:26px; color:#f6f1e8;"><?= sh_e(preg_replace('/ Ground$/', '', $o['method']['name'])) ?></span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Cancel window notice -->
    <tr>
      <td class="px" style="padding:22px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fbf4e4; border-left:3px solid #c9a96e; border-radius:4px;">
          <tr>
            <td class="sans" style="padding:12px 16px; font-size:13px; line-height:20px; color:#5c4a2c;">
              <strong style="font-weight:500;">Hold before packing until <?= sh_e($t['cancel_by']) ?>.</strong> The customer can still ask to change or cancel within 2 hours of ordering.
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Pick list -->
    <tr>
      <td class="px" style="padding:28px 32px 6px;">
        <p class="sans" style="margin:0; font-size:11px; letter-spacing:.24em; text-transform:uppercase; color:#8a6f42; font-weight:500;">Pick list</p>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:10px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="sans" style="font-size:14px; line-height:20px; color:#111111;">
<?php $first = true; foreach ($o['items'] as $it): if (!$first): ?>
          <tr><td colspan="3" style="height:12px; font-size:0; line-height:0;">&nbsp;</td></tr>
<?php endif; $first = false; if ($it['type'] === 'bundle'): $n = count($it['picks']); ?>
          <tr>
            <td colspan="3" style="padding:12px 14px; background:#f6f1e8; border-radius:6px 6px 0 0;">
              <span class="serif" style="font-size:17px;">The Somehow Five</span>
              <span style="color:#8a857c; font-size:13px;">&nbsp;&middot; 5 &times; 30 mL &middot; <?= sh_money($it['unit']) ?><?= $it['qty'] > 1 ? ' &middot; <strong style="color:#111111;">' . (int)$it['qty'] . ' sets</strong>' : '' ?></span>
            </td>
          </tr>
<?php foreach ($it['picks'] as $k => $p): $last = $k === $n - 1; $bd = $last ? '' : ' border-bottom:1px solid #f0ebe2;'; ?>
          <tr>
            <td width="48" style="padding:10px 0 10px 14px;<?= $bd ?> background:#fcfaf6;"><img src="<?= sh_e(sh_img($cfg, $p)) ?>" width="36" height="36" alt="" style="width:36px; height:36px; border-radius:6px;"></td>
            <td style="padding:10px 12px;<?= $bd ?> background:#fcfaf6;"><?= sh_e(sh_name($p)) ?> <span style="color:#8a857c;">&middot; 30 mL</span></td>
            <td align="right" class="mono" style="padding:10px 14px;<?= $bd ?> background:#fcfaf6; font-size:13px; color:#3d3b38; white-space:nowrap;">&times;<?= (int)$it['qty'] ?></td>
          </tr>
<?php endforeach; else: ?>
          <tr>
            <td width="48" style="padding:10px 0 10px 14px; border:1px solid #ece5d9; border-right:0;"><img src="<?= sh_e(sh_img($cfg, $it['id'])) ?>" width="36" height="36" alt="" style="width:36px; height:36px; border-radius:6px;"></td>
            <td style="padding:10px 12px; border-top:1px solid #ece5d9; border-bottom:1px solid #ece5d9;"><?= sh_e(sh_name($it['id'])) ?> <span style="color:#8a857c;">&middot; <?= sh_e(SH_SIZES[$it['size']] ?? '') ?> &middot; <?= sh_money($it['unit']) ?></span></td>
            <td align="right" class="mono" style="padding:10px 14px; border:1px solid #ece5d9; border-left:0; font-size:13px; color:#3d3b38; white-space:nowrap;">&times;<?= (int)$it['qty'] ?></td>
          </tr>
<?php endif; endforeach; ?>
        </table>
      </td>
    </tr>

    <!-- Customer + Ship to -->
    <tr>
      <td class="px" style="padding:30px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="col col-first" width="50%" valign="top" style="padding:0 12px 22px 0;">
              <p class="sans" style="margin:0 0 8px; font-size:11px; letter-spacing:.24em; text-transform:uppercase; color:#8a6f42; font-weight:500;">Customer</p>
              <p class="sans" style="margin:0; font-size:14px; line-height:22px; color:#111111;">
                <?= sh_e($c['first_name'] . ' ' . $c['last_name']) ?><br>
                <a href="mailto:<?= sh_e($c['email']) ?>" style="color:#8a6a35;"><?= sh_e($c['email']) ?></a><br>
<?php if (!empty($c['phone'])): ?>                <span style="color:#3d3b38;"><?= sh_e($c['phone']) ?></span><br>
<?php endif; ?>                <span style="color:#8a857c; font-size:13px;"><?= !empty($c['marketing']) ? 'Accepts marketing emails' : 'No marketing emails' ?></span>
              </p>
            </td>
            <td class="col col-gap" width="50%" valign="top" style="padding:0 0 22px 12px;">
              <p class="sans" style="margin:0 0 8px; font-size:11px; letter-spacing:.24em; text-transform:uppercase; color:#8a6f42; font-weight:500;">Ship to</p>
              <p class="sans" style="margin:0; font-size:14px; line-height:22px; color:#111111;">
                <?= sh_e($o['ship']['first_name'] . ' ' . $o['ship']['last_name']) ?><br><?= sh_e($o['ship']['address1']) ?><?= !empty($o['ship']['address2']) ? ', ' . sh_e($o['ship']['address2']) : '' ?><br><?= sh_e($o['ship']['city'] . ', ' . $o['ship']['province'] . ' ' . $o['ship']['zip']) ?><br>United States
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

<?php if (!empty($o['note'])): ?>
    <!-- Customer note -->
    <tr>
      <td class="px" style="padding:0 32px 26px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f1e8; border-radius:6px;">
          <tr>
            <td class="sans" style="padding:14px 16px; font-size:14px; line-height:21px; color:#3d3b38;">
              <span style="display:block; margin-bottom:4px; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8a857c;">Customer note</span>
              &ldquo;<?= nl2br(sh_e($o['note'])) ?>&rdquo;
            </td>
          </tr>
        </table>
      </td>
    </tr>
<?php endif; ?>

    <!-- Payment summary -->
    <tr>
      <td class="px" style="padding:0 32px 30px;">
        <p class="sans" style="margin:0 0 10px; font-size:11px; letter-spacing:.24em; text-transform:uppercase; color:#8a6f42; font-weight:500;">Payment</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="sans" style="font-size:14px; line-height:20px; color:#3d3b38; border-top:1px solid #ece5d9;">
          <tr><td style="padding:9px 0 4px;">Subtotal <span style="color:#8a857c;">&middot; <?= $bottles ?> bottles</span></td><td align="right" style="padding:9px 0 4px;"><?= sh_money($o['subtotal']) ?></td></tr>
          <tr><td style="padding:4px 0;">Shipping <span style="color:#8a857c;">&middot; <?= sh_e($o['method']['name']) ?></span></td><td align="right" style="padding:4px 0;"><?= sh_money($o['shipping']) ?></td></tr>
          <?php if ((float)$o['tax'] > 0): ?><tr><td style="padding:4px 0 10px;">Sales tax</td><td align="right" style="padding:4px 0 10px;"><?= sh_money($o['tax']) ?></td></tr><?php endif; ?>
          <tr>
            <td style="padding:10px 0 0; border-top:1px solid #ece5d9; color:#111111; font-weight:500;">Total paid<?php if (!empty($o['payment'])): ?> <span style="color:#8a857c; font-weight:400;">&middot; <?= sh_e($o['payment']) ?></span><?php endif; ?></td>
            <td align="right" class="serif" style="padding:10px 0 0; border-top:1px solid #ece5d9; font-size:20px; color:#111111;"><?= sh_money($o['total']) ?></td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Actions -->
    <tr>
      <td class="px" style="padding:0 32px 34px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td align="center" style="border-radius:6px; background:#111111;">
              <a href="mailto:<?= sh_e($c['email']) ?>?subject=<?= rawurlencode('Your Somehow Scents order ' . $o['number']) ?>" class="sans" style="display:inline-block; padding:14px 24px; font-size:14px; line-height:18px; color:#f6f1e8; text-decoration:none; font-weight:500; border-radius:6px;">Email customer &rsaquo;</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td class="px sans" style="padding:18px 32px 22px; background:#f6f3ee; border-top:1px solid #ece5d9; font-size:11px; line-height:17px; color:#8a857c;">
        Internal notification for <?= sh_e($cfg['support_email']) ?> &mdash; not sent to customers.<br>
        Allied Industrial Ventures, LLC, doing business as Somehow Scents &middot; 191 Vassar Rd, Poughkeepsie, NY 12603
      </td>
    </tr>

  </table>
</td></tr>
</table>
</body>
</html>
