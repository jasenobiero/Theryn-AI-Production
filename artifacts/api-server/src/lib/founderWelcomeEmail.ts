import { escapeHtml } from "./email";

export const FOUNDER_SPOT_LIMIT = 500;

export function buildFounderWelcomeEmail(options: {
  appUrl: string;
  firstName?: string | null;
  founderNumber: number;
}): { subject: string; text: string; html: string } {
  const { appUrl, founderNumber } = options;
  const firstName = options.firstName?.trim();
  const greeting = firstName ? `Hi ${firstName},` : "Hello,";
  const safeGreeting = firstName ? `Hi ${escapeHtml(firstName)},` : "Hello,";
  const safeAppUrl = escapeHtml(appUrl);
  const logoUrl = escapeHtml(new URL("/pwa-192.png", appUrl).toString());
  const subject = "Congratulations — your free lifetime THERYN Ultra access is unlocked";
  const text = `${greeting}\n\nCongratulations! You’re THERYN user #${founderNumber}, among the first ${FOUNDER_SPOT_LIMIT} users. You’ve earned free lifetime premium access to the THERYN Ultra plan. No paid subscription is needed.\n\nSign in at ${appUrl}`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;background-color:#0b0b0c;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#f5f5f5">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0b0b0c" style="width:100%;background-color:#0b0b0c">
    <tr>
      <td align="center" style="padding-top:32px;padding-right:16px;padding-bottom:32px;padding-left:16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#f5f5f5">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#151516" style="width:100%;max-width:600px;background-color:#151516;border:1px solid #303033;border-radius:16px">
          <tr>
            <td align="center" style="padding-top:32px;padding-right:24px;padding-bottom:16px;padding-left:24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#f5f5f5">
              <img src="${logoUrl}" width="56" height="56" border="0" alt="THERYN logo" style="display:block;width:56px;height:56px;border:0;outline:none;text-decoration:none">
              <p style="margin-top:12px;margin-right:0;margin-bottom:0;margin-left:0;font-family:Arial,Helvetica,sans-serif;font-size:18px;line-height:1.4;font-weight:700;letter-spacing:4px;color:#ffffff">THERYN</p>
            </td>
          </tr>
          <tr>
            <td style="padding-top:8px;padding-right:32px;padding-bottom:32px;padding-left:32px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;color:#f5f5f5">
              <h1 style="margin-top:0;margin-right:0;margin-bottom:20px;margin-left:0;font-family:Arial,Helvetica,sans-serif;font-size:26px;line-height:1.25;font-weight:700;color:#ffffff">You’re one of the first ${FOUNDER_SPOT_LIMIT} users</h1>
              <p style="margin-top:0;margin-right:0;margin-bottom:16px;margin-left:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;color:#f5f5f5">${safeGreeting}</p>
              <p style="margin-top:0;margin-right:0;margin-bottom:16px;margin-left:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;color:#f5f5f5">Congratulations! You’re THERYN user <strong style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;font-weight:700;color:#ffffff">#${founderNumber}</strong>, and you’ve earned <strong style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;font-weight:700;color:#ffffff">free lifetime premium access</strong> to the THERYN Ultra plan.</p>
              <p style="margin-top:0;margin-right:0;margin-bottom:24px;margin-left:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7;color:#f5f5f5">Your Ultra access is attached to this THERYN account. You don’t need to subscribe or enter payment details to use it.</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                <tr>
                  <td align="center" bgcolor="#ffffff" style="background-color:#ffffff;border-radius:8px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.2;color:#111111">
                    <a href="${safeAppUrl}" style="display:inline-block;padding-top:13px;padding-right:22px;padding-bottom:13px;padding-left:22px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.2;font-weight:700;color:#111111;text-decoration:none">Open THERYN</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  return { subject, text, html };
}

