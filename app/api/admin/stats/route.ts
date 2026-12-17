import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const [
      totalAnimals,
      disponibles,
      pendientes,
      adoptados,
      perros,
      gatos,
      otros,
      vaccinatedCount,
      sterilizedCount,
      totalUsers,
      totalApplications,
      pendingApplications,
      totalDonations,
      totalViews,
    ] = await Promise.all([
      prisma.animal.count(),
      prisma.animal.count({ where: { status: 'DISPONIBLE' } }),
      prisma.animal.count({ where: { status: 'PENDIENTE' } }),
      prisma.animal.count({ where: { status: 'ADOPTADO' } }),
      prisma.animal.count({ where: { species: { equals: 'Perro', mode: 'insensitive' } } }),
      prisma.animal.count({ where: { species: { equals: 'Gato', mode: 'insensitive' } } }),
      prisma.animal.count({
        where: {
          NOT: [
            { species: { equals: 'Perro', mode: 'insensitive' } },
            { species: { equals: 'Gato', mode: 'insensitive' } }
          ]
        }
      }),
      prisma.animal.count({ where: { isVaccinated: true } }),
      prisma.animal.count({ where: { isSterilized: true } }),
      prisma.user.count(),
      prisma.adoptionApplication.count(),
      prisma.adoptionApplication.count({ where: { status: 'PENDING' } }),
      prisma.donation.count(),
      prisma.visitedPet.count(),
    ]);

    return NextResponse.json({
      animals: {
        total: totalAnimals,
        disponibles,
        pendientes,
        adoptados,
        perros,
        gatos,
        otros,
        vaccinatedCount,
        sterilizedCount,
      },
      applications: {
        total: totalApplications,
        pending: pendingApplications,
      },
      users: {
        total: totalUsers,
      },
      donations: {
        total: totalDonations,
      },
      views: {
        total: totalViews,
      }
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json({ error: 'Error al obtener estadísticas' }, { status: 500 });
  }
}
