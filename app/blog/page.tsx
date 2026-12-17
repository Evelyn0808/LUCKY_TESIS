"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  img: string;
  summary: string;
  content: string[];
}

const articles: Article[] = [
  {
    id: 'adaptacion-perrito',
    title: '5 Consejos Esenciales para la Adaptación de tu Mascota Rescatada',
    category: 'Educación',
    date: '28 de Octubre, 2026',
    readTime: '4 min de lectura',
    img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop',
    summary: 'Aprende la regla de los 3 días, 3 semanas y 3 meses para que tu nuevo compañero se sienta seguro y feliz en casa.',
    content: [
      '**1. Aplica la regla del 3-3-3:** Los primeros 3 días el animal suele estar abrumado o asustado; a las 3 semanas comienza a comprender su rutina; a los 3 meses se siente completamente en su hogar.',
      '**2. Asígnale un espacio seguro y tranquilo:** Prepara una camita en un rincón con poco tráfico donde pueda descansar sin ser molestado cuando necesite calma.',
      '**3. Establece rutinas claras:** Horarios fijos para comer, pasear y dormir le brindan previsibilidad y reducen notablemente los niveles de estrés y ansiedad.',
      '**4. Evita sobreestimularlo al inicio:** No organices reuniones masivas con familiares o amigos durante los primeros 7 días; deja que primero cree un lazo fuerte contigo.',
      '**5. Usa siempre refuerzo positivo:** Premia los comportamientos deseados con caricias, palabras amables y premios saludables; nunca uses castigos físicos.'
    ]
  },
  {
    id: 'importancia-esterilizacion',
    title: 'La Importancia de Esterilizar a tu Mascota: Mitos y Realidades',
    category: 'Salud Veterinaria',
    date: '15 de Octubre, 2026',
    readTime: '5 min de lectura',
    img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop',
    summary: 'Conoce los inmensos beneficios para la salud de perros y gatos, así como el impacto ético para erradicar el abandono.',
    content: [
      '**Beneficio 1: Prevención de enfermedades graves:** En hembras previene infecciones uterinas mortales (piometra) y reduce a casi cero los tumores mamarios; en machos previene problemas prostáticos y cáncer testicular.',
      '**Mito Desmentido:** "Deben tener al menos una camada antes de esterilizarlos". La ciencia veterinaria ha demostrado que esto es falso y no aporta ningún beneficio psicológico o físico.',
      '**Beneficio 2: Menor tendencia a escapar:** Reduce los comportamientos de marcaje territorial y el instinto de fuga tras hembras en celo, previniendo atropellos y peleas.',
      '**Impacto Comunitario:** Una sola pareja de perros o gatos no esterilizados puede dar origen a miles de descendientes en pocos años, la gran mayoría condenados al sufrimiento en la calle.'
    ]
  },
  {
    id: 'adoptar-vs-comprar',
    title: '¿Por qué Adoptar es el Mayor Acto de Amor?',
    category: 'Adopción',
    date: '02 de Octubre, 2026',
    readTime: '4 min de lectura',
    img: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=600&h=400&fit=crop',
    summary: 'Al adoptar salvas dos vidas: la del animal que llevas a casa y la del próximo que podrá ocupar su lugar en el refugio.',
    content: [
      '**Salvas dos vidas simultáneamente:** El espacio liberado en el refugio permite rescatar a otro animal que corre peligro inminente en la calle.',
      '**Gratitud incondicional:** Los animales rescatados parecen entender el cambio radical de sus vidas y desarrollan un vínculo de lealtad incomparable.',
      '**Combates el comercio indiscriminado:** Desalientas los criaderos clandestinos que lucran con la explotación de madres reproductoras en condiciones deplorables.',
      '**Animales con protocolo médico:** En Fundación Lucky todos nuestros peluditos se entregan desparasitados, vacunados y esterilizados.'
    ]
  },
  {
    id: 'nutricion-mascotas',
    title: 'Guía de Nutrición: Cómo Elegir el Mejor Alimento para tu Amigo',
    category: 'Nutrición',
    date: '18 de Septiembre, 2026',
    readTime: '6 min de lectura',
    img: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop',
    summary: 'Aprende a leer la etiqueta nutricional del alimento balanceado y qué ingredientes evitar para proteger su salud renal y digestiva.',
    content: [
      '**El primer ingrediente importa:** Busca que el primer ingrediente sea proteína animal real (pollo, carne, salmón) y no subproductos de cereales.',
      '**Cuidado con los gatos y el agua:** Los gatos por naturaleza beben poca agua; complementar con comida húmeda de calidad previene problemas urinarios y renales crónicos.',
      '**Alimentos estrictamente prohibidos:** Nunca ofrezcas cebolla, ajo, chocolate, uvas, pasas o alimentos condimentados con sal o grasas procesadas.',
      '**Porciones adecuadas:** La obesidad en mascotas acorta hasta 2 años su esperanza de vida y sobrecarga sus articulaciones.'
    ]
  }
];

export default function BlogPage() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Educación', 'Salud Veterinaria', 'Adopción', 'Nutrición'];

  const filteredArticles = activeCategory === 'Todos'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '36px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 40px' }}>
            <span style={{ backgroundColor: '#fff7ed', color: '#ea580c', padding: '6px 16px', borderRadius: '50px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', display: 'inline-block', marginBottom: '12px', border: '1px solid #fed7aa' }}>
              Blog & Bienestar Animal
            </span>
            <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a', margin: '0 0 12px', letterSpacing: '-0.5px' }}>
              Consejos, Guías y Noticias de Cuidado
            </h1>
            <p style={{ color: '#64748b', fontSize: '15.5px', lineHeight: 1.6, margin: 0 }}>
              Artículos redactados por nuestro equipo veterinario y educadores caninos para acompañarte en cada etapa de la tenencia responsable.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '36px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '9px 20px',
                  borderRadius: '50px',
                  border: 'none',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: activeCategory === cat ? '#0f172a' : '#ffffff',
                  color: activeCategory === cat ? '#ffffff' : '#475569',
                  boxShadow: activeCategory === cat ? '0 4px 14px rgba(15, 23, 42, 0.2)' : '0 2px 8px rgba(0,0,0,0.03)',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '28px', marginBottom: '48px' }}>
            {filteredArticles.map((art) => (
              <div
                key={art.id}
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
                <div style={{ height: '210px', position: 'relative', overflow: 'hidden' }}>
                  <img src={art.img} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      backgroundColor: 'rgba(255,255,255,0.92)',
                      backdropFilter: 'blur(4px)',
                      color: '#c2410c',
                      padding: '4px 12px',
                      borderRadius: '50px',
                      fontSize: '11.5px',
                      fontWeight: 800
                    }}
                  >
                    {art.category}
                  </span>
                </div>

                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '10px' }}>
                      <span>📅 {art.date}</span>
                      <span>⏱️ {art.readTime}</span>
                    </div>

                    <h3 style={{ fontSize: '19px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px', lineHeight: 1.35 }}>
                      {art.title}
                    </h3>

                    <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                      {art.summary}
                    </p>
                  </div>

                  <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
                    <button
                      onClick={() => setSelectedArticle(art)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ea580c',
                        fontWeight: 800,
                        fontSize: '13.5px',
                        cursor: 'pointer',
                        padding: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>Leer artículo completo</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px', border: '1px solid #e2e8f0', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
              ¿Listo para cambiar una vida para siempre?
            </h3>
            <p style={{ color: '#64748b', fontSize: '14.5px', margin: '0 0 24px' }}>
              Conoce a nuestros peluditos disponibles en el catálogo y da el primer paso hacia una adopción responsable.
            </p>
            <Link
              href="/catalogo"
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                color: '#ffffff',
                padding: '12px 28px',
                borderRadius: '50px',
                fontWeight: 800,
                fontSize: '14px',
                textDecoration: 'none',
                boxShadow: '0 6px 18px rgba(249, 115, 22, 0.35)'
              }}
            >
              Explorar Catálogo de Adopción 🐾
            </Link>
          </div>

        </div>
      </main>

      {/* Article Reading Modal */}
      {selectedArticle && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflowY: 'auto'
          }}
          onClick={() => setSelectedArticle(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '720px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
              border: '1px solid #e2e8f0'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ height: '240px', position: 'relative', overflow: 'hidden' }}>
              <img src={selectedArticle.img} alt={selectedArticle.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button
                onClick={() => setSelectedArticle(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  backgroundColor: 'rgba(0,0,0,0.6)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: '32px 36px' }}>
              <div style={{ display: 'flex', gap: '14px', fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>
                <span style={{ color: '#ea580c', fontWeight: 800 }}>{selectedArticle.category}</span>
                <span>•</span>
                <span>📅 {selectedArticle.date}</span>
                <span>•</span>
                <span>⏱️ {selectedArticle.readTime}</span>
              </div>

              <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '0 0 20px', lineHeight: 1.3 }}>
                {selectedArticle.title}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: '#334155', lineHeight: 1.7 }}>
                {selectedArticle.content.map((paragraph, idx) => (
                  <p key={idx} style={{ margin: 0 }}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: '#64748b' }}>Fundación Lucky • Bienestar Animal</span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  style={{
                    padding: '9px 20px',
                    borderRadius: '50px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#ffffff',
                    color: '#475569',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  Cerrar lectura
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
