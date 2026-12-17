import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { jwtVerify } from 'jose';

const SECRET = new TextEncoder().encode('super-secret-jwt-key-for-lucky-app');

function getAuthToken(request: Request): string | null {
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) return null;
  const match = cookieHeader.match(/(?:^|;\s*)token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // 1. Verificar autenticación (solo admin puede editar)
    const token = getAuthToken(request);
    
    if (!token) {
      return NextResponse.json({ error: 'No autorizado - Inicia sesión' }, { status: 401 });
    }

    const { payload } = await jwtVerify(token, SECRET);
    if (payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'No autorizado - Rol insuficiente' }, { status: 403 });
    }

    // 2. Obtener el cuerpo de la petición
    const data = await request.json();
    const updateData: Record<string, any> = {};

    if (data.status !== undefined) {
      if (!['DISPONIBLE', 'PENDIENTE', 'ADOPTADO'].includes(data.status)) {
        return NextResponse.json({ error: 'Estado inválido' }, { status: 400 });
      }
      updateData.status = data.status;
    }

    if (data.name !== undefined) updateData.name = data.name;
    if (data.species !== undefined) updateData.species = data.species;
    if (data.breed !== undefined) updateData.breed = data.breed;
    if (data.age !== undefined) updateData.age = data.age;
    if (data.sex !== undefined) updateData.sex = data.sex;
    if (data.size !== undefined) updateData.size = data.size;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.imageUrl !== undefined) updateData.imageUrl = data.imageUrl;
    if (data.galleryUrls !== undefined) updateData.galleryUrls = data.galleryUrls;
    if (data.isVaccinated !== undefined) updateData.isVaccinated = Boolean(data.isVaccinated);
    if (data.isSterilized !== undefined) updateData.isSterilized = Boolean(data.isSterilized);

    // 3. Actualizar en la base de datos
    const { id } = await params;
    const updatedAnimal = await prisma.animal.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(updatedAnimal);
  } catch (error) {
    console.error('Error actualizando animal:', error);
    return NextResponse.json({ error: 'Error interno del servidor al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // 1. Verificar autenticación (solo admin puede borrar)
    const token = getAuthToken(request);
    
    if (!token) {
      return NextResponse.json({ error: 'No autorizado - Inicia sesión' }, { status: 401 });
    }

    const { payload } = await jwtVerify(token, SECRET);
    if (payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'No autorizado - Solo Administrador' }, { status: 403 });
    }

    // 2. Eliminar en la base de datos
    const { id } = await params;
    await prisma.animal.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Animal eliminado exitosamente' });
  } catch (error) {
    console.error('Error eliminando animal:', error);
    return NextResponse.json({ error: 'Error interno del servidor al eliminar' }, { status: 500 });
  }
}
