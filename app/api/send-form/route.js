import { checkRateLimit } from '@/lib/rateLimit';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const forwardedFor = request.headers.get('x-forwarded-for');

    const ip =
      forwardedFor?.split(',')[0]?.trim() ||
      'unknown';

    const allowed = checkRateLimit(ip);

    if (!allowed) {
      return Response.json(
        {
          error: 'Можно отправлять только одно сообщение в минуту',
        },
        {
          status: 429,
        }
      );
    }

    const {
      name,
      height,
      favoriteColor,
      birthDate,
    } = await request.json();

    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: process.env.TO_EMAIL,
      subject: 'Новая анкета',
      html:  `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
</head>

<body style="
  margin:0;
  padding:40px 20px;
  background:#0f172a;
  font-family:Arial,sans-serif;
">

  <div style="
    max-width:600px;
    margin:0 auto;
    background:#111827;
    border:1px solid #374151;
    border-radius:24px;
    overflow:hidden;
  ">

    <div style="
      background:linear-gradient(135deg,#3b82f6,#8b5cf6);
      padding:30px;
      text-align:center;
    ">
      <h1 style="
        margin:0;
        color:white;
        font-size:28px;
      ">
        📩 Новая анкета
      </h1>

      <p style="
        color:rgba(255,255,255,.8);
        margin-top:10px;
      ">
        Получена новая заявка с сайта
      </p>
    </div>

    <div style="padding:30px;">

      <div style="
        background:#1f2937;
        border-radius:16px;
        padding:18px;
        margin-bottom:15px;
      ">
        <div style="color:#9ca3af;font-size:13px;">
          Имя
        </div>

        <div style="
          color:white;
          font-size:18px;
          font-weight:600;
          margin-top:6px;
        ">
          ${name}
        </div>
      </div>

      <div style="
        background:#1f2937;
        border-radius:16px;
        padding:18px;
        margin-bottom:15px;
      ">
        <div style="color:#9ca3af;font-size:13px;">
          Рост
        </div>

        <div style="
          color:white;
          font-size:18px;
          font-weight:600;
          margin-top:6px;
        ">
          ${height} см
        </div>
      </div>

      <div style="
        background:#1f2937;
        border-radius:16px;
        padding:18px;
        margin-bottom:15px;
      ">
        <div style="color:#9ca3af;font-size:13px;">
          Любимый цвет
        </div>

        <div style="
          color:white;
          font-size:18px;
          font-weight:600;
          margin-top:6px;
        ">
          ${favoriteColor}
        </div>
      </div>

      <div style="
        background:#1f2937;
        border-radius:16px;
        padding:18px;
      ">
        <div style="color:#9ca3af;font-size:13px;">
          Дата рождения
        </div>

        <div style="
          color:white;
          font-size:18px;
          font-weight:600;
          margin-top:6px;
        ">
          ${birthDate}
        </div>
      </div>

    </div>

    <div style="
      padding:20px;
      border-top:1px solid #374151;
      text-align:center;
      color:#6b7280;
      font-size:12px;
    ">
      Отправлено через форму сайта
    </div>

  </div>

</body>
</html>
`,
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json(
      {
        error: 'Ошибка отправки',
      },
      {
        status: 500,
      }
    );
  }
}