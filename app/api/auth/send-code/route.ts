import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { sendVerificationEmail } from '../../../../lib/email';
import { verifyEmail, validatePassword } from '../../../../lib/validators';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // 1. Verificación de sintaxis y existencia del dominio (DNS MX)
    const emailCheck = await verifyEmail(email);
    if (!emailCheck.valid) {
      return NextResponse.json({ error: emailCheck.error }, { status: 400 });
    }

    // 2. Validación de contraseña segura (letras, números y carácter especial)
    if (password) {
      const passCheck = validatePassword(password);
      if (!passCheck.valid) {
        return NextResponse.json({ error: passCheck.error }, { status: 400 });
      }
    }

    const cleanEmail = email.trim().toLowerCase();

    // 3. Verificar si el correo ya está registrado en la base de datos
    const existingUser = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (existingUser) {
      return NextResponse.json({ 
        error: 'Este correo electrónico ya está registrado. Por favor inicia sesión.' 
      }, { status: 400 });
    }

    // 4. Generar código aleatorio de 6 dígitos
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutos de validez

    // 5. Enviar el correo REAL al buzón del destinatario
    const mailResult = await sendVerificationEmail(cleanEmail, code);

    // Si el envío real falla (ej. correo inexistente o sin configurar SMTP), detenemos el proceso aquí
    if (!mailResult.success) {
      return NextResponse.json({ error: mailResult.error }, { status: 400 });
    }

    // 6. Solo si el correo se envió con éxito, guardamos el código en la base de datos
    await prisma.verificationCode.deleteMany({
      where: { email: cleanEmail },
    });

    await prisma.verificationCode.create({
      data: {
        email: cleanEmail,
        code,
        expiresAt,
      },
    });

    return NextResponse.json({
      message: `Hemos enviado un código de verificación real a ${cleanEmail}. Abre tu bandeja de entrada para verlo.`,
    });
  } catch (error: any) {
    console.error('Error en send-code:', error);
    return NextResponse.json({ 
      error: 'Error al enviar código de verificación. Intenta nuevamente.' 
    }, { status: 500 });
  }
}
