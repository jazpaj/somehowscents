<?php defined('SH_MAIL') or exit; $base = rtrim($cfg['site_url'], '/'); ?>
<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title><?= sh_e('Your Somehow Scents order ' . $o['number'] . ' is confirmed') ?></title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Jost:wght@400;500&display=swap" rel="stylesheet">
<style>
  body { margin: 0; padding: 0; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table, td { border-collapse: collapse; mso-table-lspace: 0; mso-table-rspace: 0; }
  img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; display: block; }
  a { color: #8a6a35; }
  .serif { font-family: 'Bodoni Moda', Didot, 'Bodoni 72', 'Times New Roman', Georgia, serif; }
  .sans { font-family: 'Jost', 'Helvetica Neue', Helvetica, Arial, sans-serif; }
  .btn a:hover { background: #111111 !important; color: #f3eadb !important; }
  @media (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 24px !important; padding-right: 24px !important; }
    .col { display: block !important; width: 100% !important; box-sizing: border-box !important; }
    .col-gap { padding-top: 0 !important; padding-left: 26px !important; }
    .h1 { font-size: 34px !important; line-height: 40px !important; }
    .pick { width: 20% !important; }
    .pick img { width: 52px !important; height: 52px !important; }
    .step-label { font-size: 9px !important; letter-spacing: .08em !important; }
    .hide-sm { display: none !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; background:#efe9e0;">

<!-- Inbox preview text -->
<div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#efe9e0; opacity:0;">
  Thank you, <?= sh_e($o['customer']['first_name']) ?> — order <?= sh_e($o['number']) ?> is confirmed and will ship in 1–2 business days.
  &#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#efe9e0;">
<tr><td align="center" style="padding:32px 12px 40px;">

  <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; background:#ffffff;">

    <!-- Header -->
    <tr>
      <td align="center" style="background:#130b09; background-image:radial-gradient(70% 120% at 50% 0%, #3a2a1c 0%, #130b09 70%); padding:34px 24px 28px; border-bottom:1px solid #a68b5b;">
        <a href="<?= sh_e($base) ?>/" target="_blank" style="text-decoration:none;">
          <img src="<?= sh_e($base) ?>/somehowscents-assets/email/logo-full.png" width="190" alt="Somehow Scents" style="width:190px; max-width:190px; height:auto; margin:0 auto; color:#c9b07f; font-family:Georgia,serif; font-size:24px;">
        </a>
      </td>
    </tr>

    <!-- Hero -->
    <tr>
      <td class="px" align="center" style="padding:46px 56px 10px; background:#fbf8f3;">
        <p class="sans" style="margin:0 0 14px; font-size:11px; letter-spacing:.32em; text-transform:uppercase; color:#8a6f42; font-weight:500;">
          &#10022;&nbsp; Order confirmed &nbsp;&#10022;
        </p>
        <h1 class="serif h1" style="margin:0 0 16px; font-size:42px; line-height:48px; font-weight:400; color:#111111; letter-spacing:-.01em;">
          Thank you, <em style="color:#8a6a35;"><?= sh_e($o['customer']['first_name']) ?>.</em>
        </h1>
        <p class="sans" style="margin:0 auto; max-width:440px; font-size:16px; line-height:26px; color:#3d3b38;">
          Your order is confirmed and we&rsquo;re already preparing it. We&rsquo;ll email you a tracking link as soon as it&rsquo;s on its way.
        </p>
      </td>
    </tr>

    <!-- Order meta -->
    <tr>
      <td class="px" align="center" style="padding:26px 56px 8px; background:#fbf8f3;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e4ded4; background:#ffffff;">
          <tr>
            <td class="sans" align="center" style="padding:14px 26px; border-right:1px solid #e4ded4;">
              <span style="display:block; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8a857c;">Order</span>
              <span style="display:block; margin-top:4px; font-size:16px; color:#111111; font-weight:500; letter-spacing:.04em;"><?= sh_e($o['number']) ?></span>
            </td>
            <td class="sans" align="center" style="padding:14px 26px;">
              <span style="display:block; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8a857c;">Placed</span>
              <span style="display:block; margin-top:4px; font-size:16px; color:#111111;"><?= sh_e($t['date']) ?></span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Progress -->
    <tr>
      <td class="px" style="padding:30px 56px 40px; background:#fbf8f3; border-bottom:1px solid #ece5d9;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td width="25%" align="center" valign="top">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                <td width="50%" style="font-size:0; line-height:0;">&nbsp;</td>
                <td width="16" align="center"><div style="width:16px; height:16px; border-radius:16px; background:#a68b5b; font-size:0; line-height:0;">&nbsp;</div></td>
                <td width="50%" style="font-size:0; line-height:0;"><div style="height:2px; background:#a68b5b; font-size:0; line-height:0;">&nbsp;</div></td>
              </tr></table>
              <p class="sans step-label" style="margin:10px 0 0; font-size:10px; letter-spacing:.14em; text-transform:uppercase; color:#111111; font-weight:500;">Confirmed</p>
            </td>
            <td width="25%" align="center" valign="top">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                <td width="50%" style="font-size:0; line-height:0;"><div style="height:2px; background:#a68b5b; font-size:0; line-height:0;">&nbsp;</div></td>
                <td width="16" align="center"><div style="width:12px; height:12px; border-radius:16px; border:2px solid #a68b5b; background:#ffffff; font-size:0; line-height:0;">&nbsp;</div></td>
                <td width="50%" style="font-size:0; line-height:0;"><div style="height:2px; background:#ddd4c4; font-size:0; line-height:0;">&nbsp;</div></td>
              </tr></table>
              <p class="sans step-label" style="margin:10px 0 0; font-size:10px; letter-spacing:.14em; text-transform:uppercase; color:#8a6f42;">Preparing</p>
            </td>
            <td width="25%" align="center" valign="top">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                <td width="50%" style="font-size:0; line-height:0;"><div style="height:2px; background:#ddd4c4; font-size:0; line-height:0;">&nbsp;</div></td>
                <td width="16" align="center"><div style="width:12px; height:12px; border-radius:16px; border:2px solid #ddd4c4; background:#ffffff; font-size:0; line-height:0;">&nbsp;</div></td>
                <td width="50%" style="font-size:0; line-height:0;"><div style="height:2px; background:#ddd4c4; font-size:0; line-height:0;">&nbsp;</div></td>
              </tr></table>
              <p class="sans step-label" style="margin:10px 0 0; font-size:10px; letter-spacing:.14em; text-transform:uppercase; color:#a39d92;">Shipped</p>
            </td>
            <td width="25%" align="center" valign="top">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                <td width="50%" style="font-size:0; line-height:0;"><div style="height:2px; background:#ddd4c4; font-size:0; line-height:0;">&nbsp;</div></td>
                <td width="16" align="center"><div style="width:12px; height:12px; border-radius:16px; border:2px solid #ddd4c4; background:#ffffff; font-size:0; line-height:0;">&nbsp;</div></td>
                <td width="50%" style="font-size:0; line-height:0;">&nbsp;</td>
              </tr></table>
              <p class="sans step-label" style="margin:10px 0 0; font-size:10px; letter-spacing:.14em; text-transform:uppercase; color:#a39d92;">Delivered</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Items heading -->
    <tr>
      <td class="px" style="padding:38px 56px 6px;">
        <h2 class="serif" style="margin:0; font-size:24px; line-height:30px; font-weight:400; color:#111111;">Your order</h2>
      </td>
    </tr>

<?php foreach ($o['items'] as $it): if ($it['type'] === 'bundle'): ?>
    <tr>
      <td class="px" style="padding:18px 56px 22px; border-bottom:1px solid #ece5d9;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td valign="top" class="sans">
              <p class="serif" style="margin:0; font-size:19px; line-height:24px; color:#111111;">The Somehow Five</p>
              <p style="margin:4px 0 0; font-size:13px; line-height:20px; color:#8a857c;">5 &times; 30 mL eau de parfum &middot; Qty <?= (int)$it['qty'] ?></p>
            </td>
            <td valign="top" align="right" class="sans" style="font-size:16px; line-height:24px; color:#111111; white-space:nowrap;"><?= sh_money($it['unit'] * $it['qty']) ?></td>
          </tr>
        </table>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px; background:#f6f1e8; border-radius:10px;">
          <tr>
<?php foreach ($it['picks'] as $p): ?>
            <td class="pick" width="20%" align="center" valign="top" style="padding:14px 4px 12px;">
              <img src="<?= sh_e(sh_img($cfg, $p)) ?>" width="64" height="64" alt="" style="width:64px; height:64px; border-radius:8px; margin:0 auto;">
              <p class="sans" style="margin:8px 0 0; font-size:11px; line-height:14px; color:#3d3b38;"><?= sh_e(sh_short($p)) ?></p>
            </td>
<?php endforeach; ?>
          </tr>
        </table>
      </td>
    </tr>
<?php else: ?>
    <tr>
      <td class="px" style="padding:22px 56px; border-bottom:1px solid #ece5d9;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td width="80" valign="top">
              <img src="<?= sh_e(sh_img($cfg, $it['id'])) ?>" width="80" height="80" alt="<?= sh_e(sh_name($it['id'])) ?>" style="width:80px; height:80px; border-radius:10px;">
            </td>
            <td valign="middle" class="sans" style="padding-left:18px;">
              <p class="serif" style="margin:0; font-size:19px; line-height:24px; color:#111111;"><?= sh_e(sh_name($it['id'])) ?></p>
              <p style="margin:4px 0 0; font-size:13px; line-height:20px; color:#8a857c;">Eau de parfum &middot; <?= sh_e(SH_SIZES[$it['size']] ?? '') ?> &middot; Qty <?= (int)$it['qty'] ?></p>
            </td>
            <td valign="middle" align="right" class="sans" style="font-size:16px; color:#111111; white-space:nowrap;"><?= sh_money($it['unit'] * $it['qty']) ?></td>
          </tr>
        </table>
      </td>
    </tr>
<?php endif; endforeach; ?>
    <!-- Totals -->
    <tr>
      <td class="px" style="padding:22px 56px 34px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="sans" style="font-size:14px; line-height:20px; color:#3d3b38;">
          <tr><td style="padding:5px 0;">Subtotal</td><td align="right" style="padding:5px 0;"><?= sh_money($o['subtotal']) ?></td></tr>
          <tr><td style="padding:5px 0;">Shipping <span style="color:#8a857c;">&middot; <?= sh_e($o['method']['name']) ?></span></td><?php if ($o['shipping'] > 0): ?><td align="right" style="padding:5px 0;"><?= sh_money($o['shipping']) ?></td><?php else: ?><td align="right" style="padding:5px 0; color:#8a6a35;">Free</td><?php endif; ?></tr>
          <?php if ((float)$o['tax'] > 0): ?><tr><td style="padding:5px 0;">Sales tax</td><td align="right" style="padding:5px 0;"><?= sh_money($o['tax']) ?></td></tr><?php endif; ?>
          <tr><td colspan="2" style="padding:12px 0 0;"><div style="height:1px; background:#e4ded4; font-size:0; line-height:0;">&nbsp;</div></td></tr>
          <tr>
            <td style="padding:14px 0 0; font-size:12px; letter-spacing:.2em; text-transform:uppercase; color:#111111; font-weight:500;">Total</td>
            <td align="right" class="serif" style="padding:12px 0 0; font-size:26px; line-height:30px; color:#111111;"><?= sh_money($o['total']) ?> <span class="sans" style="font-size:12px; color:#8a857c; letter-spacing:.06em;">USD</span></td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Details -->
    <tr>
      <td class="px" style="padding:0 56px 38px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fbf8f3; border:1px solid #ece5d9;">
          <tr>
            <td class="col" width="50%" valign="top" style="padding:24px 24px 24px 26px;">
              <p class="sans" style="margin:0 0 8px; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8a6f42; font-weight:500;">Shipping to</p>
              <p class="sans" style="margin:0; font-size:14px; line-height:22px; color:#3d3b38;">
                <?= sh_e($o['ship']['first_name'] . ' ' . $o['ship']['last_name']) ?><br><?= sh_e($o['ship']['address1']) ?><?= !empty($o['ship']['address2']) ? ', ' . sh_e($o['ship']['address2']) : '' ?><br><?= sh_e($o['ship']['city'] . ', ' . $o['ship']['province'] . ' ' . $o['ship']['zip']) ?><br>United States
              </p>
            </td>
            <td class="col col-gap" width="50%" valign="top" style="padding:24px 26px 24px 0;">
              <p class="sans" style="margin:0 0 8px; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8a6f42; font-weight:500;">Delivery</p>
              <p class="sans" style="margin:0 0 16px; font-size:14px; line-height:22px; color:#3d3b38;"><?= sh_e($o['method']['name']) ?><br><span style="color:#8a857c;">Ships in 1&ndash;2 business days, then arrives in <?= sh_e(preg_replace('/ business days$/', '', $o['method']['eta'])) ?> business days</span></p>
<?php if (!empty($o['payment'])): ?>
              <p class="sans" style="margin:0 0 8px; font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:#8a6f42; font-weight:500;">Paid with</p>
              <p class="sans" style="margin:0; font-size:14px; line-height:22px; color:#3d3b38;"><?= sh_e($o['payment']) ?></p>
<?php endif; ?>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- CTA -->
    <tr>
      <td align="center" style="padding:0 24px 44px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="btn" align="center" style="border-radius:6px; background:#c9a96e; background-image:linear-gradient(180deg,#e9d6a8 0%,#cfb07a 55%,#b8945c 100%);">
              <a href="<?= sh_e($base) ?>/contact.html#track" target="_blank" class="sans" style="display:inline-block; padding:17px 34px; font-size:15px; line-height:20px; color:#111111; text-decoration:none; font-weight:500; letter-spacing:.02em; border-radius:6px;">Track your order &rsaquo;</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- What happens next -->
    <tr>
      <td class="px" style="padding:40px 56px 36px; background:#130b09; background-image:radial-gradient(80% 100% at 50% 0%, #2b1f15 0%, #130b09 75%);">
        <h2 class="serif" align="center" style="margin:0 0 26px; font-size:24px; line-height:30px; font-weight:400; color:#f3eadb; text-align:center;">What happens <em style="color:#c9b07f;">next</em></h2>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="col" width="33%" valign="top" align="center" style="padding:0 10px 18px;">
              <p class="serif" style="margin:0 0 8px; font-size:28px; line-height:30px; color:#c9b07f;">01</p>
              <p class="sans" style="margin:0 0 6px; font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:#f3eadb;">We prepare it</p>
              <p class="sans" style="margin:0; font-size:13px; line-height:20px; color:#b7ab98;">Carefully packed and dispatched within 1&ndash;2 business days.</p>
            </td>
            <td class="col" width="33%" valign="top" align="center" style="padding:0 10px 18px;">
              <p class="serif" style="margin:0 0 8px; font-size:28px; line-height:30px; color:#c9b07f;">02</p>
              <p class="sans" style="margin:0 0 6px; font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:#f3eadb;">You get tracking</p>
              <p class="sans" style="margin:0; font-size:13px; line-height:20px; color:#b7ab98;">A shipping email with your tracking link the moment it leaves us.</p>
            </td>
            <td class="col" width="33%" valign="top" align="center" style="padding:0 10px 18px;">
              <p class="serif" style="margin:0 0 8px; font-size:28px; line-height:30px; color:#c9b07f;">03</p>
              <p class="sans" style="margin:0 0 6px; font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:#f3eadb;">Wear it, love it</p>
              <p class="sans" style="margin:0; font-size:13px; line-height:20px; color:#b7ab98;">Not the one? Our <a href="<?= sh_e($base) ?>/returns.html" target="_blank" style="color:#c9b07f;">30-day Scent Guarantee</a> has you covered.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Help -->
    <tr>
      <td class="px" align="center" style="padding:36px 56px 34px; background:#fbf8f3;">
        <p class="serif" style="margin:0 0 10px; font-size:20px; line-height:26px; color:#111111;">Need to change something?</p>
        <p class="sans" style="margin:0 auto; max-width:440px; font-size:14px; line-height:22px; color:#3d3b38;">
          Email us within 2 hours of ordering and we&rsquo;ll do our best to update or cancel it before it ships. Just reply to this email or write to
          <a href="mailto:<?= sh_e($cfg['support_email']) ?>" style="color:#8a6a35; text-decoration:underline;"><?= sh_e($cfg['support_email']) ?></a>.
        </p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td align="center" style="padding:30px 24px 34px; background:#ffffff; border-top:1px solid #ece5d9;">
        <img src="<?= sh_e($base) ?>/somehowscents-assets/email/logo-mark.png" width="26" alt="" style="width:26px; height:auto; margin:0 auto 14px;">
        <p class="sans" style="margin:0 0 14px; font-size:11px; letter-spacing:.2em; text-transform:uppercase;">
          <a href="<?= sh_e($base) ?>/" target="_blank" style="color:#3d3b38; text-decoration:none;">Shop</a>
          <span style="color:#c9b07f;">&nbsp;&middot;&nbsp;</span>
          <a href="<?= sh_e($base) ?>/shipping.html" target="_blank" style="color:#3d3b38; text-decoration:none;">Shipping</a>
          <span style="color:#c9b07f;">&nbsp;&middot;&nbsp;</span>
          <a href="<?= sh_e($base) ?>/returns.html" target="_blank" style="color:#3d3b38; text-decoration:none;">Returns</a>
          <span style="color:#c9b07f;">&nbsp;&middot;&nbsp;</span>
          <a href="<?= sh_e($base) ?>/faq.html" target="_blank" style="color:#3d3b38; text-decoration:none;">FAQ</a>
        </p>
        <p class="sans" style="margin:0; font-size:11px; line-height:18px; color:#8a857c;">
          You&rsquo;re receiving this email because you placed an order at somehowscents.com.<br>
          Allied Industrial Ventures, LLC, doing business as Somehow Scents<br>
          191 Vassar Rd, Poughkeepsie, NY 12603, United States
        </p>
      </td>
    </tr>

  </table>
</td></tr>
</table>
</body>
</html>
