import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { prisma } from '../../../../lib/prisma';

const SECRET = new TextEncoder().encode('super-secret-jwt-key-for-lucky-app');

export async function PATCH(request: Request) {
  try {
    const cookieHeader = request.headers.get('cookie');
    const token = cookieHeader?.split('token=')[1]?.split(';')[0];

    if (!token) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const { payload } = await jwtVerify(token, SECRET);

    if (!payload || !payload.userId) {
      return NextResponse.json({ error: 'Sesión inválida' }, { status: 401 });
    }

    const { name, phone, avatar } = await request.json();

    const updateData: any = {};
    if (name && typeof name === 'string') updateData.name = name.trim();
    if (phone !== undefined) updateData.phone = typeof phone === 'string' ? phone.trim() : null;
    if (avatar !== undefined) updateData.avatar = avatar; // base64 or null

    const updatedUser = await prisma.user.update({
      where: { id: payload.userId as string },
      data: updateData,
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

    return NextResponse.json({
      message: 'Perfil y foto actualizados exitosamente en la base de datos',
      user: updatedUser,
    });
  } catch (error: any) {
    console.error('Error actualizando perfil:', error);
    return NextResponse.json({ error: 'Error al guardar cambios en la base de datos' }, { status: 500 });
  }
}

