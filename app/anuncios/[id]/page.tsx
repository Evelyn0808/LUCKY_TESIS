import React from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

const announcementsData: Record<string, {
  title: string;
  category: string;
  date: string;
  location: string;
  img: string;
  description: string;
  target?: string;
  details: string[];
}> = {
  "jornada-adopcion": {
    title: "Gran Jornada de Adopción en Parque La Carolina",
    category: "Eventos",
    date: "Sábado 21 de Noviembre, 10:00 AM - 16:00 PM",
    location: "Parque La Carolina, Sector Cruz del Papa, Quito",
    img: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=800&q=80",
    description: "Acompáñanos este fin de semana en nuestra mayor jornada de adopción del mes. Tendremos más de 20 perritos y gatitos rescatados que buscan una segunda oportunidad de vida. Todos los animales se entregan con protocolo médico completo: vacunados, desparasitados y esterilizados.",
    details: [
      "Requisitos: Copia de cédula, planilla de servicio básico y comprobante de cerramiento seguro.",
      "Charlas gratuitas sobre adiestramiento positivo y tenencia responsable.",
      "Punto de recolección de donaciones: alimento para perros/gatos y cobijas."
    ]
  },
  "campana-esterilizacion": {
    title: "Campaña Gratuita de Esterilización para Mascotas Rescatadas",
    category: "Campañas",
    date: "Domingo 29 de Noviembre, 08:30 AM",
    location: "Refugio Fundación Lucky, Quito",
    img: "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?auto=format&fit=crop&w=800&q=80",
    description: "La esterilización es el método más ético y eficaz para detener la sobrepoblación y el abandono en nuestras calles. Nuestro equipo médico realizará procedimientos quirúrgicos gratuitos para animales comunitarios y rescatados.",
    details: [
      "Cupos limitados con previa cita vía WhatsApp.",
      "Mascotas mayores de 4 meses con ayuno previo de 8 horas.",
      "Llevar manta abrigada para el periodo postoperatorio."
    ]
  },
  "urgente-toby": {
    title: "Caso Urgente: Cirugía y Rehabilitación de Toby",
    category: "Urgentes",
    date: "En curso • Meta: $450 recaudados de $600",
    location: "Clínica Veterinaria Asociada, Quito",
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
    description: "Toby fue rescatado tras ser atropellado en la vía pública. Presenta una fractura en el fémur posterior que requiere osteosíntesis con placa de titanio. Con tu apoyo podemos financiar su cirugía y las terapias de rehabilitación para que vuelva a correr feliz.",
    details: [
      "Costo estimado de la intervención quirúrgica: $380.",
      "Medicamentos postoperatorios y antibióticos: $120.",
      "Fisioterapia y controles radiológicos: $100."
    ]
  },
  "voluntariado-paseos": {
    title: "Convocatoria Abierta: Voluntariado de Paseos y Socialización",
    category: "Voluntariado",
    date: "Todos los Sábados y Domingos • 09:30 AM",
    location: "Refugio Fundación Lucky, Quito",
    img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80",
    description: "¿Amas a los animales y quieres regalarles un momento de alegría? Necesitamos manos voluntarias para pasear a los perritos en áreas verdes, cepillarlos, jugar con ellos y tomarles fotos bonitas para promover sus adopciones.",
    details: [
      "No se requiere experiencia previa, solo amor y paciencia por los animales.",
      "Inducción de 20 minutos al inicio de cada jornada.",
      "Certificado de horas de voluntariado para estudiantes universitarios."
    ]
  }
};

export default async function AnnouncementDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const announcement = announcementsData[id] || announcementsData["urgente-toby"];

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '36px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#64748b' }}>
              <Link href="/" style={{ color: '#64748b', textDecoration: 'none' }}>Inicio</Link>
              <span>&gt;</span>
              <Link href="/anuncios" style={{ color: '#64748b', textDecoration: 'none' }}>Anuncios</Link>
              <span>&gt;</span>
              <span style={{ color: '#ea580c', fontWeight: 700 }}>{announcement.title}</span>
            </div>
            <Link href="/anuncios" style={{ color: '#ea580c', fontWeight: 700, fontSize: '13.5px', textDecoration: 'none' }}>
              &larr; Volver a todos los anuncios
            </Link>
          </div>

          {/* Main Card */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '28px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', marginBottom: '32px' }}>
            
            <div style={{ height: '380px', width: '100%', position: 'relative', overflow: 'hidden' }}>
              <img src={announcement.img} alt={announcement.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  backgroundColor: announcement.category === 'Urgentes' ? '#fee2e2' : '#ffedd5',
                  color: announcement.category === 'Urgentes' ? '#b91c1c' : '#c2410c',
                  padding: '6px 16px',
                  borderRadius: '50px',
                  fontSize: '13px',
                  fontWeight: 800
                }}
              >
                {announcement.category}
              </span>
            </div>

            <div style={{ padding: '36px 40px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '16px', fontSize: '14px', color: '#64748b' }}>
                <span>📅 <strong>Fecha:</strong> {announcement.date}</span>
                <span>📍 <strong>Lugar:</strong> {announcement.location}</span>
              </div>

              <h1 style={{ fontSize: '30px', fontWeight: 800, color: '#0f172a', margin: '0 0 18px', lineHeight: 1.3 }}>
                {announcement.title}
              </h1>

              <p style={{ fontSize: '16px', color: '#475569', lineHeight: 1.8, marginBottom: '28px' }}>
                {announcement.description}
              </p>

              {/* Specific Details List */}
              <div style={{ backgroundColor: '#f8fafc', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0', marginBottom: '32px' }}>
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px' }}>
                  Detalles importantes:
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {announcement.details.map((detail, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#334155', lineHeight: 1.5 }}>
                      <span style={{ color: '#ea580c', fontWeight: 800 }}>🐾</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Box */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link
                  href="/donaciones"
                  style={{
                    background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                    color: '#ffffff',
                    padding: '13px 28px',
                    borderRadius: '50px',
                    fontWeight: 800,
                    fontSize: '14px',
                    textDecoration: 'none',
                    boxShadow: '0 6px 18px rgba(249, 115, 22, 0.35)'
                  }}
                >
                  Apoyar con una Donación ❤️
                </Link>

                <Link
                  href="/apadrinar"
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#1e293b',
                    padding: '13px 26px',
                    borderRadius: '50px',
                    fontWeight: 700,
                    fontSize: '14px',
                    textDecoration: 'none',
                    border: '1.5px solid #cbd5e1'
                  }}
                >
                  Apadrinar Mascota
                </Link>

                <a
                  href={`https://wa.me/593991234567?text=${encodeURIComponent(`Hola Fundación Lucky, deseo información sobre: ${announcement.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: '#22c55e',
                    color: '#ffffff',
                    padding: '13px 26px',
                    borderRadius: '50px',
                    fontWeight: 800,
                    fontSize: '14px',
                    textDecoration: 'none'
                  }}
                >
                  Consultar por WhatsApp 💬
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
