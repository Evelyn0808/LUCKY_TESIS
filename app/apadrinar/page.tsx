import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { prisma } from '../../lib/prisma';

export default async function ApadrinarPage() {
  let animales = [];
  try {
    animales = await prisma.animal.findMany({
      where: { status: 'DISPONIBLE' },
      take: 6,
      orderBy: { createdAt: 'desc' }
    });
  } catch (err) {
    console.warn('Error cargando animales para apadrinar:', err);
  }

  const tiers = [
    {
      name: 'Padrino Bronce',
      amount: '$15',
      period: '/ mes',
      icon: '🥉',
      badge: 'Básico',
      description: 'Asegura antiparasitarios, vitaminas y el plan de vacunación preventivo de tu ahijado.',
      features: ['Certificado digital de apadrinamiento', 'Fotos mensuales de su evolución', 'Agradecimiento en nuestra comunidad'],
      recommended: false
    },
    {
      name: 'Padrino Plata',
      amount: '$25',
      period: '/ mes',
      icon: '🥈',
      badge: 'Más Popular',
      description: 'Cubre su alimentación balanceada de alta calidad, chequeos médicos y cuidados diarios en el refugio.',
      features: ['Todo lo de Bronce', 'Videos exclusivos de tu ahijado/a', 'Coordinación de visitas para pasearlo en el refugio'],
      recommended: true
    },
    {
      name: 'Padrino Oro',
      amount: '$50',
      period: '/ mes',
      icon: '🥇',
      badge: 'Impacto Total',
      description: 'Cobertura médica integral, exámenes de laboratorio, medicinas y rehabilitación especializada.',
      features: ['Todo lo de Plata', 'Seguimiento clínico directo', 'Visita VIP y sesión de fotos con tu ahijado'],
      recommended: false
    }
  ];

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '36px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Breadcrumbs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#64748b', marginBottom: '24px' }}>
            <Link href="/" style={{ color: '#64748b', textDecoration: 'none' }}>Inicio</Link>
            <span>&gt;</span>
            <span style={{ color: '#ea580c', fontWeight: 700 }}>Programa de Apadrinamiento</span>
          </div>

          {/* Hero Section */}
          <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%)', borderRadius: '28px', padding: '48px 40px', color: '#ffffff', marginBottom: '48px', boxShadow: '0 16px 40px rgba(0,0,0,0.1)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <span style={{ background: 'rgba(249, 115, 22, 0.25)', color: '#fdba74', padding: '6px 14px', borderRadius: '50px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', display: 'inline-block', marginBottom: '16px', border: '1px solid rgba(249, 115, 22, 0.4)' }}>
                Cambia un destino hoy
              </span>
              <h1 style={{ fontSize: '36px', fontWeight: 800, margin: '0 0 16px', color: '#ffffff', lineHeight: 1.2 }}>
                Apadrina y sé el ángel guardián de un rescatado
              </h1>
              <p style={{ color: '#cbd5e1', fontSize: '15.5px', lineHeight: 1.6, margin: '0 0 28px' }}>
                Si por tiempo o espacio no puedes adoptar en casa, tu apadrinamiento mensual asegura comida, medicinas y cuidados dignos para un peludito mientras espera a su familia definitiva.
              </p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link href="#planes" style={{ background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', color: '#ffffff', padding: '12px 28px', borderRadius: '50px', fontWeight: 800, fontSize: '14px', textDecoration: 'none', boxShadow: '0 6px 18px rgba(249, 115, 22, 0.35)' }}>
                  Ver Planes de Apadrinamiento
                </Link>
                <Link href="/donaciones" style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', padding: '12px 24px', borderRadius: '50px', fontWeight: 700, fontSize: '14px', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.2)' }}>
                  Donación Única
                </Link>
              </div>
            </div>

            <div style={{ position: 'relative', textAlign: 'center' }}>
              <img 
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80" 
                alt="Perrito en recuperación" 
                style={{ width: '100%', maxHeight: '340px', objectFit: 'cover', borderRadius: '24px', boxShadow: '0 12px 32px rgba(0,0,0,0.3)', border: '4px solid rgba(255,255,255,0.1)' }} 
              />
              <div style={{ position: 'absolute', bottom: '16px', left: '20px', right: '20px', background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(8px)', padding: '12px 18px', borderRadius: '16px', color: '#ffffff', fontSize: '13px', fontWeight: 600 }}>
                &ldquo;Tu apoyo mensual me da comida calientita y una segunda oportunidad.&rdquo; 🐾
              </div>
            </div>
          </div>

          {/* 3 Pillars of Impact */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
            <div style={{ background: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 6px 20px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '36px', marginBottom: '14px' }}>🍲</div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', margin: '0 0 8px' }}>Alimentación Especial</h3>
              <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Comida balanceada formulada para cada etapa (cachorros, adultos y adultos mayores con dietas especiales).
              </p>
            </div>

            <div style={{ background: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 6px 20px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '36px', marginBottom: '14px' }}>🩺</div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', margin: '0 0 8px' }}>Atención Veterinaria</h3>
              <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Vacunas completas, desparasitaciones periódicas, cirugías de esterilización y medicamentos continuos.
              </p>
            </div>

            <div style={{ background: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', boxShadow: '0 6px 20px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '36px', marginBottom: '14px' }}>🏡</div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', margin: '0 0 8px' }}>Hogar Seguro y Cariño</h3>
              <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Espacios limpios, abrigo en noches frías y paseos diarios con voluntarios hasta encontrar un hogar para siempre.
              </p>
            </div>
          </div>

          {/* REAL ANIMALS FOR SPONSORSHIP */}
          <div style={{ marginBottom: '56px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Nuestros Residentes
                </span>
                <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0' }}>
                  Conoce a los peluditos que puedes apadrinar
                </h2>
              </div>
              <Link href="/catalogo" style={{ color: '#ea580c', fontWeight: 700, fontSize: '14px', textDecoration: 'none' }}>
                Ver todos en el catálogo &rarr;
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
              {animales.map((animal) => (
                <div key={animal.id} style={{ background: '#ffffff', borderRadius: '22px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: '200px', position: 'relative', overflow: 'hidden', backgroundColor: '#fed7aa' }}>
                    <img 
                      src={animal.imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80'} 
                      alt={animal.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(4px)', color: '#c2410c', padding: '4px 12px', borderRadius: '50px', fontSize: '11.5px', fontWeight: 800 }}>
                      {animal.species}
                    </span>
                  </div>

                  <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '19px', fontWeight: 800, margin: '0 0 4px', color: '#0f172a' }}>
                        {animal.name}
                      </h4>
                      <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#64748b' }}>
                        {animal.breed || 'Mestizo'} • {animal.age || '1 año'}
                      </p>
                      <p style={{ margin: '0 0 16px', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                        {animal.description || 'Un peludito noble y agradecido que espera encontrar a su padrino especial.'}
                      </p>
                    </div>

                    <Link 
                      href={`/donaciones?ahijado=${encodeURIComponent(animal.name)}`}
                      style={{
                        display: 'block',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                        color: '#ffffff',
                        padding: '10px 16px',
                        borderRadius: '50px',
                        fontWeight: 800,
                        fontSize: '13px',
                        textDecoration: 'none',
                        boxShadow: '0 4px 12px rgba(249, 115, 22, 0.25)'
                      }}
                    >
                      Apadrinar a {animal.name} ❤️
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SPONSORSHIP TIERS */}
          <div id="planes" style={{ marginBottom: '56px' }}>
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px' }}>
              <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                Planes Mensuales
              </span>
              <h2 style={{ fontSize: '30px', fontWeight: 800, color: '#0f172a', margin: '6px 0 12px' }}>
                Elige cómo deseas transformar su vida
              </h2>
              <p style={{ color: '#64748b', fontSize: '15px' }}>
                Puedes cancelar o pausar tu apadrinamiento en cualquier momento sin compromisos forzosos.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {tiers.map((tier) => (
                <div 
                  key={tier.name}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '24px',
                    padding: '36px 28px',
                    border: tier.recommended ? '2.5px solid #f97316' : '1px solid #e2e8f0',
                    boxShadow: tier.recommended ? '0 16px 36px rgba(249, 115, 22, 0.12)' : '0 8px 24px rgba(0,0,0,0.03)',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  {tier.recommended && (
                    <span style={{ position: 'absolute', top: '-13px', left: '50%', transform: 'translateX(-50%)', background: '#f97316', color: '#ffffff', padding: '4px 16px', borderRadius: '50px', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                      {tier.badge}
                    </span>
                  )}

                  <div>
                    <div style={{ fontSize: '36px', marginBottom: '12px' }}>{tier.icon}</div>
                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
                      {tier.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '16px' }}>
                      <span style={{ fontSize: '36px', fontWeight: 800, color: '#ea580c' }}>{tier.amount}</span>
                      <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 600 }}>{tier.period}</span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6, marginBottom: '24px' }}>
                      {tier.description}
                    </p>

                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {tier.features.map((feat, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13.5px', color: '#334155' }}>
                          <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link 
                    href={`/donaciones?plan=${encodeURIComponent(tier.name)}&monto=${encodeURIComponent(tier.amount)}`}
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      background: tier.recommended ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' : '#f1f5f9',
                      color: tier.recommended ? '#ffffff' : '#1e293b',
                      padding: '12px 20px',
                      borderRadius: '50px',
                      fontWeight: 800,
                      fontSize: '14px',
                      textDecoration: 'none',
                      boxShadow: tier.recommended ? '0 6px 18px rgba(249, 115, 22, 0.3)' : 'none'
                    }}
                  >
                    Elegir {tier.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div style={{ background: '#ffffff', borderRadius: '24px', padding: '40px 32px', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(0,0,0,0.03)' }}>
            <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', textAlign: 'center', marginBottom: '32px' }}>
              ¿Cómo funciona el Apadrinamiento en 4 pasos?
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#ffedd5', color: '#c2410c', fontWeight: 800, fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  1
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Elige a tu ahijado</h4>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Selecciona a la mascota con la que sientas mayor conexión en nuestro catálogo.
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#ffedd5', color: '#c2410c', fontWeight: 800, fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  2
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Aporte mensual</h4>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Configura tu aporte mediante transferencia o tarjeta desde $15 al mes.
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#ffedd5', color: '#c2410c', fontWeight: 800, fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  3
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Recibe novedades</h4>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Te enviamos fotos, videos y reportes veterinarios mensuales de tu ahijado/a.
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#ffedd5', color: '#c2410c', fontWeight: 800, fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  4
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Visítalo y acompáñalo</h4>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Ven al refugio a conocerlo, pasearlo y darle amor hasta que encuentre hogar.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
