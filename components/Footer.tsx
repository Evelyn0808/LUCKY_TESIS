import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#cbd5e1', paddingTop: '64px', paddingBottom: '32px', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Main Footer Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px', marginBottom: '56px' }}>
          
          {/* Column 1: Brand & Mission */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <img 
                src="/logo.png" 
                alt="Logo Fundación Lucky" 
                style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'contain', backgroundColor: '#ffffff', padding: '2px' }} 
              />
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.3px' }}>
                Fundación Lucky
              </h3>
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: '#94a3b8', marginBottom: '22px' }}>
              Dedicados al rescate, rehabilitación y adopción responsable de animales en situación de vulnerabilidad en Quito y sus alrededores.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a 
                href="https://www.facebook.com/luckybienestaranimal" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook"
                style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', textDecoration: 'none', transition: 'all 0.2s' }}
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a 
                href="https://www.instagram.com/luckybienestaranimal" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
                style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', textDecoration: 'none', transition: 'all 0.2s' }}
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a 
                href="https://wa.me/593991234567" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="WhatsApp"
                style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', textDecoration: 'none', transition: 'all 0.2s' }}
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff', marginBottom: '20px', letterSpacing: '0.3px' }}>
              Navegación
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <Link href="/" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}>
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/catalogo" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}>
                  Nuestros Animales en Adopción
                </Link>
              </li>
              <li>
                <Link href="/apadrinar" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}>
                  Programa de Apadrinamiento
                </Link>
              </li>
              <li>
                <Link href="/anuncios" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}>
                  Eventos y Campañas
                </Link>
              </li>
              <li>
                <Link href="/blog" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}>
                  Blog y Consejos de Cuidado
                </Link>
              </li>
              <li>
                <Link href="/donaciones" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}>
                  Donar y Ayudar
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Shelter Info (With official Google Maps link) */}
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff', marginBottom: '20px', letterSpacing: '0.3px' }}>
              Atención y Refugio
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px', color: '#94a3b8' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <span style={{ color: '#f97316', fontWeight: 700 }}>•</span>
                <div>
                  <span style={{ display: 'block', color: '#cbd5e1', fontWeight: 700 }}>Ubicación del Refugio:</span>
                  <a 
                    href="https://maps.app.goo.gl/aVjHQy1hmme7mYmc7" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ color: '#f97316', textDecoration: 'none', fontSize: '13.5px' }}
                  >
                    Fundación Lucky Bienestar Animal (Ver mapa en Google Maps &rarr;)
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <span style={{ color: '#f97316', fontWeight: 700 }}>•</span>
                <div>
                  <span style={{ display: 'block', color: '#cbd5e1', fontWeight: 700 }}>Correo electrónico:</span>
                  <span>contacto@fundacionlucky.org</span>
                </div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <span style={{ color: '#f97316', fontWeight: 700 }}>•</span>
                <div>
                  <span style={{ display: 'block', color: '#cbd5e1', fontWeight: 700 }}>Teléfono de atención:</span>
                  <span>+593 99 123 4567</span>
                </div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <span style={{ color: '#f97316', fontWeight: 700 }}>•</span>
                <div>
                  <span style={{ display: 'block', color: '#cbd5e1', fontWeight: 700 }}>Horario de visitas:</span>
                  <span>Lunes a Sábado: 09:00 - 17:00 (Con cita previa)</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Urgent & Direct Help */}
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff', marginBottom: '20px', letterSpacing: '0.3px' }}>
              ¿Deseas apoyar al refugio?
            </h4>
            <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#94a3b8', marginBottom: '18px' }}>
              Cada aporte asegura alimento balanceado, atención veterinaria y medicinas para los animales rescatados.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link 
                href="/donaciones" 
                style={{
                  display: 'inline-block',
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  color: '#ffffff',
                  padding: '11px 20px',
                  borderRadius: '50px',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 14px rgba(249, 115, 22, 0.3)'
                }}
              >
                Hacer una donación
              </Link>
              <Link 
                href="/apadrinar" 
                style={{
                  display: 'inline-block',
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.08)',
                  color: '#ffffff',
                  padding: '10px 20px',
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '13px',
                  textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.15)'
                }}
              >
                Apadrinar un rescatado
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Credits */}
        <div style={{ paddingTop: '28px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', fontSize: '13px', color: '#64748b' }}>
          <p style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} Fundación Lucky Bienestar Animal. Todos los derechos reservados.
          </p>
          <div style={{ display: 'flex', gap: '18px' }}>
            <Link href="/dashboard-contacto" style={{ color: '#64748b', textDecoration: 'none' }}>
              Contacto
            </Link>
            <Link href="/gestion-mascotas" style={{ color: '#64748b', textDecoration: 'none' }}>
              Panel de Administración
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
