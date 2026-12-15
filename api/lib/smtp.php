<?php
/* =========================================================
   Minimal SMTP sender for Namecheap Private Email
   (mail.privateemail.com). Sends one multipart/alternative
   message (plain text + HTML) over SSL (465) or STARTTLS (587).
   No third-party libraries needed.
   ========================================================= */
defined('SH_MAIL') or exit;

class ShSmtpError extends Exception {}

class ShSmtp
{
    private $sock;
    private $cfg;
    private $log = [];

    public function __construct(array $cfg) { $this->cfg = $cfg; }

    /** The conversation with the mail server (password lines hidden). */
    public function transcript() { return implode("\n", $this->log); }

    /**
     * @param array $msg  to, to_name, subject, html, text, reply_to (optional), reply_to_name (optional)
     */
    public function send(array $msg)
    {
        $c = $this->cfg;
        $secure = $c['smtp_secure'] ?? 'ssl';   // ssl | tls | none (none = local testing only)
        $host = $c['smtp_host'];
        $port = (int)($c['smtp_port'] ?? ($secure === 'ssl' ? 465 : 587));
        $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;

        $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => $host]]);
        $this->sock = @stream_socket_client($remote, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $ctx);
        if (!$this->sock) throw new ShSmtpError("Could not connect to $remote: $errstr ($errno)");
        stream_set_timeout($this->sock, 30);

        try {
            $this->expect(220);
            $ehloHost = $c['ehlo_host'] ?? 'somehowscents.com';
            $this->cmd("EHLO $ehloHost", 250);
            if ($secure === 'tls') {
                $this->cmd('STARTTLS', 220);
                if (!stream_socket_enable_crypto($this->sock, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | (defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT') ? STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT : 0)))
                    throw new ShSmtpError('STARTTLS negotiation failed');
                $this->cmd("EHLO $ehloHost", 250);
            }
            if (!empty($c['smtp_user'])) {
                $this->cmd('AUTH LOGIN', 334);
                $this->cmd(base64_encode($c['smtp_user']), 334, true);
                $this->cmd(base64_encode($c['smtp_pass']), 235, true);
            }
            $from = $c['from_email'];
            $this->cmd('MAIL FROM:<' . $this->addr($from) . '>', 250);
            $this->cmd('RCPT TO:<' . $this->addr($msg['to']) . '>', [250, 251]);
            $this->cmd('DATA', 354);
            $data = $this->build($msg);
            fwrite($this->sock, $data . "\r\n.\r\n");
            $this->expect(250);
            $this->cmd('QUIT', 221);
        } finally {
            if (is_resource($this->sock)) fclose($this->sock);
        }
        return true;
    }

    private function addr($a)
    {
        $a = trim($a);
        if (!filter_var($a, FILTER_VALIDATE_EMAIL)) throw new ShSmtpError('Invalid email address');
        return $a;
    }

    private function header($name, $email)
    {
        $email = $this->addr($email);
        if ($name === null || $name === '') return $email;
        return $this->encodeWord($name) . " <$email>";
    }

    private function encodeWord($s)
    {
        $s = str_replace(["\r", "\n"], ' ', $s);
        return preg_match('/[^\x20-\x7E]|["\\\\]/', $s) ? '=?UTF-8?B?' . base64_encode($s) . '?=' : '"' . $s . '"';
    }

    private function build(array $m)
    {
        $c = $this->cfg;
        $boundary = 'sh_' . bin2hex(random_bytes(12));
        $domain = substr(strrchr($c['from_email'], '@'), 1);
        $subject = str_replace(["\r", "\n"], ' ', $m['subject']);
        $h = [
            'Date: ' . date('r'),
            'From: ' . $this->header($c['from_name'] ?? '', $c['from_email']),
            'To: ' . $this->header($m['to_name'] ?? '', $m['to']),
            'Subject: ' . (preg_match('/[^\x20-\x7E]/', $subject) ? '=?UTF-8?B?' . base64_encode($subject) . '?=' : $subject),
            'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . $domain . '>',
            'MIME-Version: 1.0',
            'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
        ];
        if (!empty($m['reply_to'])) $h[] = 'Reply-To: ' . $this->header($m['reply_to_name'] ?? '', $m['reply_to']);

        $part = function ($type, $body) use ($boundary) {
            return "--$boundary\r\nContent-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
                . rtrim(chunk_split(base64_encode($body), 76, "\r\n")) . "\r\n";
        };
        $body = $part('text/plain', $m['text']) . $part('text/html', $m['html']) . "--$boundary--";
        // base64 bodies never start a line with '.', so no dot-stuffing is needed.
        return implode("\r\n", $h) . "\r\n\r\n" . $body;
    }

    private function cmd($line, $expect, $secret = false)
    {
        fwrite($this->sock, $line . "\r\n");
        $this->log[] = 'C: ' . ($secret ? '[hidden]' : $line);
        return $this->expect($expect);
    }

    private function expect($codes)
    {
        $codes = (array)$codes;
        $resp = '';
        while (($line = fgets($this->sock, 1024)) !== false) {
            $resp .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        $this->log[] = 'S: ' . trim($resp);
        $code = (int)substr($resp, 0, 3);
        if (!in_array($code, $codes, true)) throw new ShSmtpError('SMTP error: ' . trim($resp));
        return $resp;
    }
}
