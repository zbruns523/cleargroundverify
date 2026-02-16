// src/lib/mailer.ts
export async function sendMail({ to, subject, text, html }: {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}) {
  const res = await fetch("https://send.api.mailtrap.io/api/send", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.MAILTRAP_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: {
        email: process.env.MAILTRAP_FROM_EMAIL,
        name: process.env.MAILTRAP_FROM_NAME,
      },
      to: [{ email: to }],
      subject,
      text: text ?? "",
      html: html ?? text ?? "",
      category: "CGV Transactional",
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Mailtrap send error:", errText);
    throw new Error(`Failed to send email: ${res.statusText}`);
  }

  return await res.json();
}
