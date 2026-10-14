const fromEmail = "campus@adepenlinea.com";
const fromName = "Mayorista Solar";

export const sendMail = async (
  toEmail: string | string[],
  subject: string,
  html: string,
  apiKey: string,
  accountName: string,
  recipientName = "Mayorista Solar",
): Promise<void> => {
  const url = `https://${accountName}.ipzmarketing.com/api/v1/send_emails`;
  const emails = Array.isArray(toEmail) ? toEmail : [toEmail];

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Auth-Token": apiKey,
    },
    body: JSON.stringify({
      from: { email: fromEmail, name: fromName },
      to: emails.map((email) => ({ email, name: recipientName })),
      subject,
      html_part: html,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Error al enviar correo: ${errorText}`);
  }
};
