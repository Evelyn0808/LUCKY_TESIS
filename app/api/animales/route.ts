import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET() {
  try {
    const animales = await prisma.animal.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(animales);
  } catch (error) {
    console.error('Error fetching animals:', error);
    return NextResponse.json({ error: 'Error al obtener animales' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data.name || !data.species) {
      return NextResponse.json({ error: 'Nombre y especie son requeridos' }, { status: 400 });
    }

    const newAnimal = await prisma.animal.create({
      data: {
        name: data.name,
        species: data.species,
        breed: data.breed || null,
        age: data.age || null,
        sex: data.sex || 'Macho',
        size: data.size || 'Mediano',
        status: data.status || 'DISPONIBLE',
        description: data.description || null,
        imageUrl: data.imageUrl || null,
        galleryUrls: Array.isArray(data.galleryUrls) ? data.galleryUrls : [],
        isVaccinated: data.isVaccinated !== undefined ? Boolean(data.isVaccinated) : true,
        isSterilized: data.isSterilized !== undefined ? Boolean(data.isSterilized) : true,
      }
    });

    return NextResponse.json(newAnimal, { status: 201 });
  } catch (error) {
    console.error('Error creating animal:', error);
    return NextResponse.json({ error: 'Error al crear animal' }, { status: 500 });
  }
}
