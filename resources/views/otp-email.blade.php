<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>OTP Verification</title>
  <!--
    Email notes:
    - Uses table layout for better email client compatibility.
    - Minimal CSS + inline-friendly structure.
    - Blade variable: {{ $otp }}
  -->
</head>

<body style="margin:0; padding:0; background:#f6f7fb;">
  <!-- Preheader (hidden preview text) -->
  <div style="display:none; font-size:1px; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden;">
    Your one-time verification code is {{ $otp }}. It expires soon.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f7fb; padding:24px 0;">
    <tr>
      <td align="center" style="padding:0 12px;">
        <!-- Container -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
          style="width:600px; max-width:600px; background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 6px 24px rgba(15,23,42,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="padding:22px 24px; background:#0f172a;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <div style="font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#ffffff;">
                      Your App / Company
                    </div>
                    <div style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#cbd5e1; margin-top:4px;">
                      Verification Code
                    </div>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <!-- Simple badge -->
                    <span style="display:inline-block; font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#0f172a; background:#e2e8f0; padding:6px 10px; border-radius:999px;">
                      OTP
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:24px;">
              <div style="font-family:Arial, Helvetica, sans-serif; font-size:18px; font-weight:700; color:#0f172a;">
                Confirm your email
              </div>

              <div style="font-family:Arial, Helvetica, sans-serif; font-size:14px; color:#334155; line-height:1.6; margin-top:10px;">
                Use the one-time password (OTP) below to complete your verification. This code is valid for a short time only.
              </div>

              <!-- OTP Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;">
                <tr>
                  <td align="center" style="padding:18px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px;">
                    <div style="font-family:Arial, Helvetica, sans-serif; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#64748b;">
                      Your verification code
                    </div>
                    <div style="font-family:Arial, Helvetica, sans-serif; font-size:34px; font-weight:800; letter-spacing:0.18em; color:#0f172a; margin-top:10px;">
                      {{ $otp }}
                    </div>
                    <div style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#64748b; margin-top:10px;">
                      If you didn’t request this, you can safely ignore this email.
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Optional CTA (some apps like a button even if OTP is used) -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;">
                <tr>
                  <td>
                    <div style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#64748b; line-height:1.6;">
                      Having trouble? Copy and paste the code into the verification screen.
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <div style="height:1px; background:#e2e8f0; margin:22px 0;"></div>

              <!-- Security Tips -->
              <div style="font-family:Arial, Helvetica, sans-serif; font-size:14px; font-weight:700; color:#0f172a;">
                Security reminder
              </div>
              <ul style="margin:10px 0 0; padding-left:18px; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#334155; line-height:1.6;">
                <li>Never share your OTP with anyone.</li>
                <li>Our staff will never ask for your code.</li>
                <li>If you suspect unusual activity, change your password immediately.</li>
              </ul>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 24px; background:#f8fafc; border-top:1px solid #e2e8f0;">
              <div style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#64748b; line-height:1.6;">
                This is an automated message—please do not reply.
              </div>
              <div style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#94a3b8; margin-top:6px;">
                © <?php echo date('Y'); ?> Your App / Company. All rights reserved.
              </div>
            </td>
          </tr>

        </table>

        <!-- Small spacer -->
        <div style="height:18px;"></div>

        <!-- Tiny footer note -->
        <div style="font-family:Arial, Helvetica, sans-serif; font-size:11px; color:#94a3b8; text-align:center; max-width:600px;">
          If you received this email by mistake, you can ignore it.
        </div>
      </td>
    </tr>
  </table>
</body>
</html>