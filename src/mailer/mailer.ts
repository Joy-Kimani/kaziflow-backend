import nodemailer from "nodemailer";

export const sendNotificationEmail = async (
  email: string,
  firstName: string,
  subject: string,
  message: string,
  actionUrl?: string
): Promise<string> => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_SENDER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"Kaziflow" <${process.env.EMAIL_SENDER}>`,
      to: email,
      subject,
      text: `${message}`,

      html: `
        <html>
        <body style="margin:0; padding:0; background-color:#f8f5f0; font-family: Arial, sans-serif;">
          
          <div style="max-width:600px; margin:40px auto; background:#fffff8; border-radius:12px; overflow:hidden; box-shadow:0 6px 20px rgba(0,0,0,0.06); border:1px solid #eee;">
            
            <!-- Header -->
            <div style="background:#6b0f1a; padding:24px; text-align:center;">
              <h1 style="color:#fdfaf6; margin:0; letter-spacing:1px;">Kaziflow</h1>
              <p style="color:#f3e8e8; margin:6px 0 0; font-size:14px;">
                Work. Collaborate. Execute with precision.
              </p>
            </div>

            <!-- Body -->
            <div style="padding:32px;">
              <h2 style="margin-top:0; color:#3b0d11;">${subject}</h2>

              <p style="color:#4b2e2e;">
                Hi <strong>${firstName}</strong>,
              </p>

              <p style="color:#5a3e3e; line-height:1.7;">
                ${message}
              </p>

              ${
                actionUrl
                  ? `
                <div style="margin:30px 0; text-align:center;">
                  <a href="${actionUrl}" 
                     style="
                       background:#6b0f1a;
                       color:#fffaf5;
                       padding:12px 22px;
                       border-radius:8px;
                       text-decoration:none;
                       font-weight:600;
                       letter-spacing:0.5px;
                       display:inline-block;
                     ">
                    Open Kaziflow
                  </a>
                </div>
              `
                  : ""
              }

              <p style="color:#8b6f6f; font-size:13px;">
                If you didn’t expect this email, you can safely ignore it.
              </p>
            </div>

            <!-- Footer -->
            <div style="background:#f4ede6; padding:20px; text-align:center; font-size:12px; color:#7a5c5c;">
              <p style="margin:0;">© ${new Date().getFullYear()} Kaziflow</p>
              <p style="margin:6px 0 0;">Designed for focused, high-performing teams</p>
            </div>

          </div>
        </body>
        </html>
      `,
    };

    const mailRes = await transporter.sendMail(mailOptions);

    if (mailRes.accepted.length > 0) {
      return "Notification email sent successfully";
    } else if (mailRes.rejected.length > 0) {
      return "Notification email not sent, please try again";
    } else {
      return "Email server error";
    }
  } catch (error) {
    console.error(error);
    return "Email server error";
  }
};


