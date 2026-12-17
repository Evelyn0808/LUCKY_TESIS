import React from 'react';
import { prisma } from '../../../lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import TrackPetView from '../../../components/TrackPetView';
import PetPhotoCarousel from '../../../components/PetPhotoCarousel';

export default async function AnimalDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // Fetch directly from DB since it's a Server Component
    const animal = await prisma.animal.findUnique({
        where: { id }
    });

    if (!animal) {
        return notFound();
    }

    const whatsappNumber = "593991234567";
    const message = encodeURIComponent(`Hola Fundación Lucky. Deseo información sobre ${animal.name} y agendar una cita para conocerlo.`);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

    return (
        <>
            <Navbar />
            <TrackPetView 
                id={animal.id} 
                name={animal.name} 
                species={animal.species} 
                breed={animal.breed} 
                age={animal.age} 
                imageUrl={animal.imageUrl} 
            />
            <main className="animal-detail-page" style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '32px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    
                    <div style={{ marginBottom: '24px' }}>
                        <Link 
                            href="/catalogo" 
                            style={{ 
                                display: 'inline-flex', 
                                alignItems: 'center', 
                                gap: '8px', 
                                color: '#ea580c', 
                                textDecoration: 'none', 
                                fontWeight: 700, 
                                fontSize: '14px' 
                            }}
                        >
                            &larr; Volver al catálogo de adopción
                        </Link>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '40px', alignItems: 'flex-start' }}>
                        
                        {/* Interactive Photo Carousel (Main Photo + Thumbnails Slider Below) */}
                        <div style={{ width: '100%' }}>
                            <PetPhotoCarousel 
                                mainImage={animal.imageUrl} 
                                galleryUrls={(animal as any).galleryUrls || []} 
                                petName={animal.name} 
                                species={animal.species} 
                            />
                        </div>

                        {/* Pet Information & Adoption Action */}
                        <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px', border: '1px solid #e2e8f0', boxShadow: '0 8px 30px rgba(0,0,0,0.03)' }}>
                            
                            <div style={{ marginBottom: '20px' }}>
                                <span style={{ 
                                    backgroundColor: animal.status === 'ADOPTADO' ? '#dcfce7' : animal.status === 'PENDIENTE' ? '#fef3c7' : '#ffedd5',
                                    color: animal.status === 'ADOPTADO' ? '#15803d' : animal.status === 'PENDIENTE' ? '#b45309' : '#c2410c',
                                    padding: '5px 14px',
                                    borderRadius: '50px',
                                    fontSize: '12px',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.6px',
                                    display: 'inline-block',
                                    marginBottom: '10px'
                                }}>
                                    {animal.status === 'ADOPTADO' ? 'Adoptado' : animal.status === 'PENDIENTE' ? 'En proceso' : 'Disponible para adopción'}
                                </span>

                                <h1 style={{ fontSize: '34px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px', letterSpacing: '-0.5px' }}>
                                    {animal.name}
                                </h1>
                                <p style={{ fontSize: '15px', color: '#64748b', margin: 0, fontWeight: 600 }}>
                                    {animal.breed || 'Sin raza'} • {animal.species}
                                </p>
                            </div>

                            {/* Clean Badges (No cartoon emojis) */}
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
                                <div style={{ backgroundColor: '#f8fafc', padding: '8px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '13px', fontWeight: 700, color: '#334155' }}>
                                    Edad: {animal.age || 'Desconocida'}
                                </div>
                                <div style={{ backgroundColor: '#ecfdf5', padding: '8px 16px', borderRadius: '12px', border: '1px solid #a7f3d0', fontSize: '13px', fontWeight: 700, color: '#059669' }}>
                                    Salud: Protocolo completo
                                </div>
                                <div style={{ backgroundColor: '#f8fafc', padding: '8px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '13px', fontWeight: 700, color: '#334155' }}>
                                    Ubicación: Quito Centro
                                </div>
                            </div>

                            {/* Description */}
                            <div style={{ marginBottom: '32px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>
                                    Historia y personalidad
                                </h3>
                                <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.7, margin: 0 }}>
                                    {animal.description || 'Una mascota noble y cariñosa que busca un hogar responsable donde le brinden afecto, atención veterinaria y paseos diarios.'}
                                </p>
                            </div>

                            {/* CTA Box */}
                            <div style={{ backgroundColor: '#f8fafc', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0' }}>
                                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>
                                    ¿Deseas adoptar a {animal.name}?
                                </h4>
                                <p style={{ fontSize: '13.5px', color: '#64748b', lineHeight: 1.5, margin: '0 0 18px' }}>
                                    Agenda una cita para venir a conocerlo al refugio. El proceso es guiado por nuestros voluntarios y garantiza el bienestar de la mascota.
                                </p>
                                <a 
                                    href={whatsappLink} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    style={{
                                        display: 'block',
                                        textAlign: 'center',
                                        padding: '13px 24px',
                                        borderRadius: '50px',
                                        background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                                        color: '#ffffff',
                                        fontWeight: 800,
                                        fontSize: '14px',
                                        textDecoration: 'none',
                                        boxShadow: '0 6px 18px rgba(249, 115, 22, 0.3)'
                                    }}
                                >
                                    Agendar cita para conocer a {animal.name}
                                </a>
                            </div>

                        </div>

                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
