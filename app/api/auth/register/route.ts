import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import bcrypt from 'bcrypt';
import { verifyEmail, validatePassword } from '../../../../lib/validators';

// Función para obtener el siguiente ID secuencial como '001', '002', '003', etc.
async function getNextUserId(): Promise<string> {
  const users = await prisma.user.findMany({
    select: { id: true },
  });

  let maxNum = 0;
  for (const u of users) {
    const num = parseInt(u.id, 10);
    if (!isNaN(num) && num > maxNum) {
      maxNum = num;
    }
  }

  const nextNum = maxNum + 1;
  return nextNum.toString().padStart(3, '0');
}

export async function POST(request: Request) {
  try {
    const { email, password, name, code } = await request.json();

    if (!email || !password || !name || !code) {
      return NextResponse.json({ 
        error: 'Faltan campos requeridos (nombre, correo, contraseña y código de verificación)' 
      }, { status: 400 });
    }

    // 1. Verificación de correo
    const emailCheck = await verifyEmail(email);
    if (!emailCheck.valid) {
      return NextResponse.json({ error: emailCheck.error }, { status: 400 });
    }

    // 2. Verificación estricta de contraseña (letras, números, carácter especial, mín. 8 caracteres)
    const passCheck = validatePassword(password);
    if (!passCheck.valid) {
      return NextResponse.json({ error: passCheck.error }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanCode = code.trim();

    // 3. Verificar si el correo ya existe
    const existingUser = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'El email ya está registrado' }, { status: 400 });
    }

    // 4. Validar el código de verificación
    const validCodeRecord = await prisma.verificationCode.findFirst({
      where: {
        email: cleanEmail,
        code: cleanCode,
        expiresAt: {
          gt: new Date(),
        },
      },
    });

    if (!validCodeRecord) {
      return NextResponse.json({ 
        error: 'El código de verificación es incorrecto o ha expirado. Por favor solicita uno nuevo.' 
      }, { status: 400 });
    }

    // 5. Obtener el siguiente ID secuencial (001, 002, 003, etc.)
    const nextId = await getNextUserId();

    // 6. Encriptar contraseña
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 7. Crear el usuario en la BD con el ID secuencial
    const user = await prisma.user.create({
      data: {
        id: nextId,
        email: cleanEmail,
        password: hashedPassword,
        name,
        role: 'USUARIO',
      },
    });

    // 8. Eliminar el código usado
    await prisma.verificationCode.deleteMany({
      where: { email: cleanEmail },
    });

    return NextResponse.json({ 
      message: 'Usuario verificado y registrado exitosamente', 
      userId: user.id 
    }, { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Error interno del servidor al registrar' }, { status: 500 });
  }
}
