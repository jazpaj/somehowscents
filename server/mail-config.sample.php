<?php
/* =========================================================
   Somehow Scents — private mail settings

   WHERE THIS FILE GOES (important):
     /home/<your-cpanel-user>/somehow-private/mail-config.php
   That folder sits NEXT TO public_html, not inside it, so the
   password can never be downloaded from the website.

   1. In cPanel File Manager, open your home folder (the one that
      contains public_html) and create a folder: somehow-private
   2. Upload this file into it and rename it to mail-config.php
   3. Fill in smtp_pass and test_key below, then Save.
   4. Set the file's permissions to 600.
   ========================================================= */
return [
    // Namecheap Private Email (support@somehowscents.com)
    'smtp_host'   => 'mail.privateemail.com',
    'smtp_port'   => 465,
    'smtp_secure' => 'ssl',                      // 465 = ssl, 587 = tls
    'smtp_user'   => 'support@somehowscents.com',
    'smtp_pass'   => 'PASTE-THE-MAILBOX-PASSWORD-HERE',

    'from_email'    => 'support@somehowscents.com',
    'from_name'     => 'Somehow Scents',
    'support_email' => 'support@somehowscents.com',   // receives the new-order alerts

    // Where the email images load from (your live site, no trailing slash)
    'site_url' => 'https://somehowscents.com',

    // A long random secret for /api/mail-test.php — make up 20+ letters and numbers
    'test_key' => 'CHANGE-ME-TO-A-LONG-RANDOM-SECRET',

    // Error log location (this same private folder)
    'private_dir' => __DIR__,
];
