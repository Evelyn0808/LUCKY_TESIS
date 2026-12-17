"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function AnunciosPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filters = ['Todos', 'Eventos', 'Campañas', 'Urgentes', 'Voluntariado'];

  const announcements = [
    {
      id: "jornada-adopcion",
      title: "Gran Jornada de Adopción en Parque La Carolina",
      datetime: "Sábado 21 de Noviembre, 10:00 AM - 16:00 PM",
      category: "Eventos",
      summary: "Ven a conocer a más de 20 perritos y gatitos rescatados listos para entrega inmediata con carné de vacunas y desparasitación.",
      location: "Parque La Carolina, Sector Cruz del Papa, Quito",
      img: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "campana-esterilizacion",
      title: "Campaña Gratuita de Esterilización para Mascotas Rescatadas",
      datetime: "Domingo 29 de Noviembre, 08:30 AM",
      category: "Campañas",
      summary: "Jornada veterinaria comunitaria para prevenir el abandono. Cupos limitados con previa inscripción en nuestra web.",
      location: "Refugio Fundación Lucky, Quito",
      img: "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "urgente-toby",
      title: "Caso Urgente: Cirugía y Rehabilitación de Toby",
      datetime: "En curso • Meta: $450 recaudados de $600",
      category: "Urgentes",
      summary: "Toby fue rescatado tras un atropello y necesita una intervención ortopédica de urgencia en su patita trasera.",
      location: "Clínica Veterinaria Asociada, Quito",
      img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "voluntariado-paseos",
      title: "Convocatoria Abierta: Voluntariado de Paseos y Socialización",
      datetime: "Todos los Sábados y Domingos • 09:30 AM",
      category: "Voluntariado",
      summary: "Dedica un par de horas el fin de semana para pasear, cepillar y dar amor a nuestros perritos mientras esperan ser adoptados.",
      location: "Refugio Fundación Lucky, Quito",
      img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const filtered = activeFilter === 'Todos'
    ? announcements
    : announcements.filter(a => a.category === activeFilter);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '36px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Header Banner */}
          <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%)', borderRadius: '28px', padding: '44px 40px', color: '#ffffff', marginBottom: '40px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
            <div style={{ maxWidth: '640px' }}>
              <span style={{ background: 'rgba(249, 115, 22, 0.25)', color: '#fdba74', padding: '5px 14px', borderRadius: '50px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', display: 'inline-block', marginBottom: '14px', border: '1px solid rgba(249, 115, 22, 0.4)' }}>
                Comunidad & Novedades
              </span>
              <h1 style={{ fontSize: '36px', fontWeight: 800, margin: '0 0 12px', color: '#ffffff', letterSpacing: '-0.5px' }}>
                Anuncios, Eventos y Campañas
              </h1>
              <p style={{ color: '#cbd5e1', fontSize: '15.5px', lineHeight: 1.6, margin: 0 }}>
                Entérate de las próximas ferias de adopción, jornadas veterinarias gratuitas y casos urgentes que necesitan tu apoyo.
              </p>
            </div>
            <Link
              href="/donaciones"
              style={{
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                color: '#ffffff',
                padding: '13px 26px',
                borderRadius: '50px',
                fontWeight: 800,
                fontSize: '14px',
                textDecoration: 'none',
                boxShadow: '0 6px 18px rgba(249, 115, 22, 0.35)',
                whiteSpace: 'nowrap'
              }}
            >
              Apoyar una Campaña ❤️
            </Link>
          </div>

          {/* Filter Pills */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                style={{
                  padding: '9px 20px',
                  borderRadius: '50px',
                  border: 'none',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: activeFilter === filter ? '#0f172a' : '#ffffff',
                  color: activeFilter === filter ? '#ffffff' : '#475569',
                  boxShadow: activeFilter === filter ? '0 4px 14px rgba(15, 23, 42, 0.2)' : '0 2px 8px rgba(0,0,0,0.03)',
                  transition: 'all 0.2s'
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Announcements Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '28px' }}>
            {filtered.map((ann) => (
              <div
                key={ann.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.03)';
                }}
              >
                <div style={{ height: '220px', position: 'relative', overflow: 'hidden' }}>
                  <img src={ann.img} alt={ann.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      backgroundColor:
                        ann.category === 'Urgentes' ? '#fee2e2' :
                        ann.category === 'Eventos' ? '#ffedd5' :
                        ann.category === 'Campañas' ? '#ecfdf5' : '#f1f5f9',
                      color:
                        ann.category === 'Urgentes' ? '#b91c1c' :
                        ann.category === 'Eventos' ? '#c2410c' :
                        ann.category === 'Campañas' ? '#047857' : '#334155',
                      padding: '4px 12px',
                      borderRadius: '50px',
                      fontSize: '12px',
                      fontWeight: 800,
                      backdropFilter: 'blur(4px)'
                    }}
                  >
                    {ann.category}
                  </span>
                </div>

                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '12.5px', color: '#ea580c', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
                      📅 {ann.datetime}
                    </span>
                    <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px', lineHeight: 1.3 }}>
                      {ann.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, margin: '0 0 14px' }}>
                      {ann.summary}
                    </p>
                    <span style={{ fontSize: '12px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      📍 {ann.location}
                    </span>
                  </div>

                  <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
                    <Link
                      href={`/anuncios/${ann.id}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: '#ea580c',
                        fontWeight: 800,
                        fontSize: '13.5px',
                        textDecoration: 'none'
                      }}
                    >
                      <span>Ver detalles completos</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
