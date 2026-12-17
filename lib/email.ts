import nodemailer from 'nodemailer';

function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass,
    },
  });
}

export async function sendVerificationEmail(
  toEmail: string,
  code: string
): Promise<{ success: boolean; error?: string }> {
  const transporter = getTransporter();

  // Si no hay contraseña de aplicación en .env, NO permitir registro simulado
  if (!transporter) {
    console.error('[SMTP ERROR] No se ha configurado SMTP_PASS en el archivo .env.');
    return {
      success: false,
      error: 'El servidor de correo no está activo. Es necesario ingresar la contraseña de aplicación en el archivo .env para enviar correos reales.',
    };
  }

  const mailOptions = {
    from: `"Fundación Lucky 🐾" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: `🐾 Tu código de verificación: ${code} - Fundación Lucky`,
    html: `
      <div style="font-family: 'Outfit', Arial, sans-serif; max-width: 520px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #fee2e2; box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); padding: 32px 24px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 26px; font-weight: 800;">Fundación Lucky</h1>
          <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.95;">Bienestar y Protección Animal</p>
        </div>

        <!-- Body -->
        <div style="padding: 32px 28px; text-align: center; color: #1f2937;">
          <h2 style="font-size: 20px; margin-top: 0; color: #1f2937;">Confirma tu correo electrónico</h2>
          <p style="font-size: 14px; color: #4b5563; line-height: 1.6; margin-bottom: 24px;">
            Has solicitado registrarte en Fundación Lucky con este correo. Para verificar que este buzón realmente te pertenece y activar tu cuenta, ingresa este código en la página:
          </p>

          <!-- OTP Box -->
          <div style="display: inline-block; background: #fff7ed; border: 2px dashed #f97316; border-radius: 12px; padding: 16px 36px; margin: 12px 0 24px;">
            <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #ea580c;">
              ${code}
            </span>
          </div>

          <p style="font-size: 12px; color: #6b7280; margin: 0;">
            ⏳ Este código es confidencial y vence en <strong>10 minutos</strong>.<br/>
            Si tú no solicitaste este registro, ignora este mensaje.
          </p>
        </div>

        <!-- Footer -->
        <div style="background: #fafaf9; padding: 18px; text-align: center; font-size: 11px; color: #9ca3af; border-top: 1px solid #f3f4f6;">
          Fundación Lucky Bienestar Animal • Correo remitente oficial: ${process.env.SMTP_USER}<br/>
          <em>Cambiando vidas, una patita a la vez.</em>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`[EMAIL REAL ENVIADO] Código enviado exitosamente al buzón real de: ${toEmail}`);
    return { success: true };
  } catch (error: any) {
    console.error('[EMAIL ERROR] Error enviando correo vía Google SMTP:', error.message);
    
    let userFriendlyError = 'No se pudo enviar el correo de verificación. Verifica que el correo esté bien escrito.';
    if (error.responseCode === 550 || error.responseCode === 551 || error.responseCode === 553) {
      userFriendlyError = `El correo ${toEmail} no existe en los servidores de correo o no puede recibir mensajes.`;
    } else if (error.code === 'EAUTH') {
      userFriendlyError = 'Error de autenticación SMTP: Verifica la contraseña de aplicación de tu correo en .env.';
    }

    return { 
      success: false, 
      error: userFriendlyError 
    };
  }
}
