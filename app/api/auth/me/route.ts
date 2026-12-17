import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { prisma } from '../../../../lib/prisma';

const SECRET = new TextEncoder().encode('super-secret-jwt-key-for-lucky-app');

export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get('cookie');
    const token = cookieHeader?.split('token=')[1]?.split(';')[0];

    if (!token) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const { payload } = await jwtVerify(token, SECRET);

    if (!payload || !payload.userId) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    // Buscar datos actualizados del usuario en la base de datos
    const user = await prisma.user.findUnique({
      where: { id: payload.userId as string },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        avatar: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    // Si el token expira o es inválido
    return NextResponse.json({ user: null }, { status: 200 });
  }
}

