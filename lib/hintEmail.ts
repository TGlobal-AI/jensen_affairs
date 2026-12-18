// The hint email, styled after the site: cream paper, black ink, yellow blocks,
// blue for TGlobal and red for JIJI BAI. Tables and inline styles only, so it
// survives Gmail, Outlook and Apple Mail.

const INK = "#0D0D0D";
const PAPER = "#FAF6E9";
const YELLOW = "#FFE600";
const BLUE = "#002CE2";
const RED = "#C81E1E";
const MUTED = "#3D3B35";

const STAMP = "Anton,Impact,'Arial Narrow Bold','Arial Narrow',sans-serif";
const BODY = "Lexend,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "'Spline Sans Mono','Courier New',Courier,monospace";

export const HINT_SUBJECT = "A friendly hint";

export const HINT_ABOUT =
  "This was sent through Jensen Affairs, a parody website by TGlobal and JIJI BAI. " +
  "A visitor chose this message and typed your address. The site does not know who they are, " +
  "does not keep your address, and sends at most one of these a day to any address.";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const label = (color: string) =>
  `font-family:${MONO};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${color}`;

export function buildHintEmail(hint: string, siteUrl: string) {
  const site = siteUrl.replace(/\/+$/, "");
  const shown = site.replace(/^https?:\/\//, "");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${HINT_SUBJECT}</title>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Lexend:wght@400;700&family=Spline+Sans+Mono:wght@700&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:${PAPER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Someone thinks you should read this. The cat agrees.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAPER};">
<tr><td align="center" style="padding:0 12px 32px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">

  <tr><td align="center" style="background:${INK};padding:8px 12px;${label(YELLOW)}">
    &#9733; A TGlobal &times; JIJI BAI collaboration &middot; Parody &#9733;
  </td></tr>

  <tr><td style="padding:20px 0 16px;border-bottom:2px solid ${INK};">
    <a href="${site}" style="display:inline-block;background:${YELLOW};border:2px solid ${INK};padding:4px 10px;font-family:${STAMP};font-size:24px;line-height:28px;text-transform:uppercase;color:${INK};text-decoration:none;">Jensen Affairs</a>
  </td></tr>

  <tr><td style="padding:28px 0 0;">
    <span style="display:inline-block;background:${INK};padding:4px 10px;${label("#FFFFFF")}">Side B &middot; Don&#39;t be Jensen &middot; Hint card</span>
  </td></tr>
  <tr><td style="padding:14px 0 0;font-family:${STAMP};font-size:44px;line-height:46px;text-transform:uppercase;color:${INK};">
    Someone sent you a<br>
    <span style="display:inline-block;background:${YELLOW};border:2px solid ${INK};padding:0 8px;margin-top:6px;">friendly hint.</span>
  </td></tr>

  <tr><td style="padding:24px 0 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF;border-top:2px solid ${INK};border-left:2px solid ${INK};border-right:8px solid ${INK};border-bottom:8px solid ${INK};">
      <tr><td style="background:#EFE9D5;border-bottom:2px solid ${INK};padding:8px 14px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="${label(INK)}">Exhibit 00 &middot; Incoming hint</td>
          <td align="right"><span style="display:inline-block;background:${YELLOW};border:2px solid ${INK};padding:2px 8px;${label(INK)}">For your eyes only</span></td>
        </tr></table>
      </td></tr>
      <tr><td style="padding:26px 22px 28px;font-family:${BODY};font-size:22px;line-height:32px;font-weight:700;color:${INK};white-space:pre-wrap;word-break:break-word;">${esc(hint)}</td></tr>
      <tr><td style="background:${INK};padding:8px 14px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="${label("#FFFFFF")}">Status: delivered</td>
          <td align="right" style="${label(YELLOW)}">The cat knows</td>
        </tr></table>
      </td></tr>
    </table>
  </td></tr>

  <tr><td style="padding:28px 0 0;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="background:${RED};border-top:2px solid ${INK};border-left:2px solid ${INK};border-right:6px solid ${INK};border-bottom:6px solid ${INK};">
        <a href="${site}/#workspace" style="display:inline-block;padding:12px 22px;${label("#FFFFFF")};font-size:13px;text-decoration:none;">Am I a Jensen? Take the quiz &rarr;</a>
      </td>
    </tr></table>
  </td></tr>

  <tr><td style="padding:28px 0 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#EFE9D5;border:2px solid ${INK};">
      <tr><td style="padding:14px 16px;">
        <div style="${label(BLUE)}">What is this email?</div>
        <div style="padding-top:6px;font-family:${BODY};font-size:13px;line-height:20px;color:${MUTED};">${HINT_ABOUT}</div>
      </td></tr>
    </table>
  </td></tr>

  <tr><td style="padding:28px 0 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${YELLOW};border:2px solid ${INK};">
      <tr><td align="center" style="padding:22px 16px 6px;font-family:${STAMP};font-size:38px;line-height:40px;text-transform:uppercase;color:${INK};">Jensen Affairs</td></tr>
      <tr><td align="center" style="padding:0 16px;font-family:${BODY};font-size:13px;line-height:20px;color:${INK};">A TGlobal &times; JIJI BAI parody collaboration. Satire only. Please don&#39;t be him.</td></tr>
      <tr><td align="center" style="padding:16px 16px 8px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="background:${BLUE};border:2px solid ${INK};">
            <a href="https://tglobal.in" style="display:inline-block;padding:9px 16px;font-family:${BODY};font-size:20px;line-height:20px;font-weight:700;letter-spacing:-0.8px;color:#FFFFFF;text-decoration:none;"><img src="${site}/brand/tglobal-mark-white.png" width="18" height="18" alt="" style="vertical-align:-2px;border:0;margin-right:5px;">tglobal</a>
          </td>
          <td width="12"></td>
          <td style="background:${RED};border:2px solid ${INK};">
            <a href="https://jijibai.com" style="display:inline-block;padding:10px 16px;line-height:0;text-decoration:none;"><img src="${site}/brand/jijibai-white.png" width="104" height="18" alt="JIJI BAI" style="border:0;font-family:${STAMP};font-size:18px;color:#FFFFFF;"></a>
          </td>
        </tr></table>
      </td></tr>
      <tr><td align="center" style="padding:8px 16px 20px;${label(INK)}">
        <a href="${site}" style="color:${INK};">${esc(shown)}</a>
      </td></tr>
    </table>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

  const text = `SOMEONE SENT YOU A FRIENDLY HINT

${hint}

--
${HINT_ABOUT}
${site}`;

  return { subject: HINT_SUBJECT, html, text };
}
