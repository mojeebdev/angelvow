import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM = "AngelVow <noreply@angelvow.xyz>"



export async function sendWishPublishedEmail({
  to,
  name,
  wishTitle,
  wishSlug,
  goalAmount,
}: {
  to: string
  name: string
  wishTitle: string
  wishSlug: string
  goalAmount: string
}) {
  const wishUrl = `https://angelvow.xyz/wish/${wishSlug}`

  await resend.emails.send({
    from: FROM,
    to,
    subject: `Your wish is live — ${wishTitle}`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
<body style="margin:0;padding:0;background:#FBF7F2;font-family:'DM Mono',monospace,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#FBF7F2;padding:48px 24px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:14px;border:1px solid rgba(26,20,16,0.08);overflow:hidden;">

          <!-- Header bar -->
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,#F5A623,#E8712A);"></td>
          </tr>

          <!-- Logo -->
          <tr>
            <td style="padding:28px 32px 0;">
              <span style="font-family:Georgia,serif;font-size:20px;font-weight:400;color:#1A1410;">
                Angel<span style="color:#F5A623;">Vow</span>
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:24px 32px 32px;">
              <p style="font-size:11px;color:rgba(26,20,16,0.4);letter-spacing:0.12em;text-transform:uppercase;margin:0 0 16px;">
                Your wish is live
              </p>
              <h1 style="font-family:Georgia,serif;font-size:28px;font-weight:400;color:#1A1410;line-height:1.2;margin:0 0 12px;">
                ${wishTitle}
              </h1>
              <p style="font-size:12px;color:rgba(26,20,16,0.5);line-height:1.7;margin:0 0 24px;">
                Hi ${name}, your wish is now published and visible on the AngelVow feed.
                Share the link below to start receiving donations.
              </p>

              <!-- Goal stat -->
              <table cellpadding="0" cellspacing="0" style="background:rgba(245,166,35,0.06);border:1px solid rgba(245,166,35,0.2);border-radius:8px;width:100%;margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="font-size:10px;color:rgba(26,20,16,0.4);letter-spacing:0.1em;text-transform:uppercase;margin:0 0 4px;">Goal amount</p>
                    <p style="font-size:22px;font-weight:500;color:#F5A623;letter-spacing:-0.02em;margin:0;">
                      $${Number(goalAmount).toLocaleString()} <span style="font-size:10px;color:rgba(26,20,16,0.35);">USDC</span>
                    </p>
                  </td>
                </tr>
              </table>

              <!-- CTA -->
              <a href="${wishUrl}" style="display:block;text-align:center;background:linear-gradient(135deg,#F5A623,#E8712A);color:#1A1410;text-decoration:none;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:15px 24px;border-radius:8px;margin-bottom:20px;">
                View Your Wish →
              </a>

              <p style="font-size:10px;color:rgba(26,20,16,0.3);text-align:center;margin:0;">
                Or copy: <a href="${wishUrl}" style="color:#F5A623;">${wishUrl}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;border-top:1px solid rgba(26,20,16,0.06);">
              <p style="font-size:10px;color:rgba(26,20,16,0.3);margin:0;letter-spacing:0.04em;">
                © 2026 BlindspotLab · AngelVow · Built on Base
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim(),
  })
}



export async function sendDonationReceivedEmail({
  to,
  name,
  wishTitle,
  wishSlug,
  donationAmount,
  donorWallet,
  message,
  raisedAmount,
  goalAmount,
}: {
  to: string
  name: string
  wishTitle: string
  wishSlug: string
  donationAmount: string
  donorWallet?: string | null
  message?: string | null
  raisedAmount: string
  goalAmount: string
}) {
  const wishUrl = `https://angelvow.xyz/wish/${wishSlug}`
  const progress = Math.min(
    Math.round((Number(raisedAmount) / Number(goalAmount)) * 100),
    100
  )
  const remaining = Math.max(0, Number(goalAmount) - Number(raisedAmount))
  const isFunded = Number(raisedAmount) >= Number(goalAmount)

  await resend.emails.send({
    from: FROM,
    to,
    subject: isFunded
      ? `🎉 Your wish "${wishTitle}" is fully funded!`
      : `Someone donated to your wish — ${wishTitle}`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
<body style="margin:0;padding:0;background:#FBF7F2;font-family:'DM Mono',monospace,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#FBF7F2;padding:48px 24px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:14px;border:1px solid rgba(26,20,16,0.08);overflow:hidden;">

          <!-- Header bar -->
          <tr>
            <td style="height:3px;background:${isFunded ? "#1F7A3A" : "linear-gradient(90deg,#F5A623,#E8712A)"};"></td>
          </tr>

          <!-- Logo -->
          <tr>
            <td style="padding:28px 32px 0;">
              <span style="font-family:Georgia,serif;font-size:20px;font-weight:400;color:#1A1410;">
                Angel<span style="color:#F5A623;">Vow</span>
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:24px 32px 32px;">

              <p style="font-size:11px;color:${isFunded ? "#1F7A3A" : "rgba(26,20,16,0.4)"};letter-spacing:0.12em;text-transform:uppercase;margin:0 0 16px;">
                ${isFunded ? "Wish fully funded" : "New donation"}
              </p>

              <h1 style="font-family:Georgia,serif;font-size:26px;font-weight:400;color:#1A1410;line-height:1.2;margin:0 0 12px;">
                ${isFunded ? `Your wish is fully funded!` : `Someone fulfilled part of your wish`}
              </h1>

              <p style="font-size:12px;color:rgba(26,20,16,0.5);line-height:1.7;margin:0 0 24px;">
                Hi ${name}, <strong style="color:#1A1410;">${wishTitle}</strong> just received a donation of
                <strong style="color:#F5A623;">$${Number(donationAmount).toLocaleString()} USDC</strong>
                ${donorWallet ? `from <span style="font-family:monospace;">${donorWallet.slice(0, 6)}…${donorWallet.slice(-4)}</span>` : "from an anonymous donor"}.
                ${isFunded ? " Your wish is now completely funded — congratulations!" : ""}
              </p>

              ${message ? `
              <!-- Donor message -->
              <table cellpadding="0" cellspacing="0" style="background:rgba(26,20,16,0.03);border-left:2px solid #F5A623;width:100%;margin-bottom:24px;border-radius:0 6px 6px 0;">
                <tr>
                  <td style="padding:14px 16px;">
                    <p style="font-family:Georgia,serif;font-size:15px;font-style:italic;color:rgba(26,20,16,0.6);line-height:1.6;margin:0;">
                      "${message}"
                    </p>
                  </td>
                </tr>
              </table>
              ` : ""}

              <!-- Progress stats -->
              <table cellpadding="0" cellspacing="0" style="width:100%;margin-bottom:24px;">
                <tr>
                  <td width="50%" style="padding-right:8px;">
                    <table cellpadding="0" cellspacing="0" style="background:rgba(245,166,35,0.06);border:1px solid rgba(245,166,35,0.2);border-radius:8px;width:100%;">
                      <tr>
                        <td style="padding:14px 16px;">
                          <p style="font-size:9px;color:rgba(26,20,16,0.4);letter-spacing:0.1em;text-transform:uppercase;margin:0 0 4px;">Total raised</p>
                          <p style="font-size:18px;font-weight:500;color:#F5A623;margin:0;">
                            $${Number(raisedAmount).toLocaleString()} <span style="font-size:9px;color:rgba(26,20,16,0.3);">USDC</span>
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="50%" style="padding-left:8px;">
                    <table cellpadding="0" cellspacing="0" style="background:rgba(26,20,16,0.03);border:1px solid rgba(26,20,16,0.07);border-radius:8px;width:100%;">
                      <tr>
                        <td style="padding:14px 16px;">
                          <p style="font-size:9px;color:rgba(26,20,16,0.4);letter-spacing:0.1em;text-transform:uppercase;margin:0 0 4px;">${isFunded ? "Goal reached" : "Still needed"}</p>
                          <p style="font-size:18px;font-weight:500;color:${isFunded ? "#1F7A3A" : "#1A1410"};margin:0;">
                            ${isFunded ? "✓ Funded" : `$${remaining.toLocaleString()} <span style="font-size:9px;color:rgba(26,20,16,0.3);">USDC</span>`}
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Progress bar -->
              <table cellpadding="0" cellspacing="0" style="width:100%;margin-bottom:8px;">
                <tr>
                  <td style="background:rgba(26,20,16,0.07);border-radius:2px;height:4px;">
                    <div style="width:${progress}%;height:4px;background:${isFunded ? "#1F7A3A" : "#F5A623"};border-radius:2px;"></div>
                  </td>
                </tr>
              </table>
              <p style="font-size:10px;color:rgba(26,20,16,0.35);margin:0 0 24px;letter-spacing:0.04em;">
                ${progress}% funded
              </p>

              <!-- CTA -->
              <a href="${wishUrl}" style="display:block;text-align:center;background:linear-gradient(135deg,#F5A623,#E8712A);color:#1A1410;text-decoration:none;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:15px 24px;border-radius:8px;">
                View Your Wish →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;border-top:1px solid rgba(26,20,16,0.06);">
              <p style="font-size:10px;color:rgba(26,20,16,0.3);margin:0;letter-spacing:0.04em;">
                © 2026 BlindspotLab · AngelVow · Built on Base
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim(),
  })
}