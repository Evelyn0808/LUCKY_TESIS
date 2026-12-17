"use client";

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const err = await res.json();
        setErrorMessage(err.error || 'Error al enviar el mensaje');
      }
    } catch (error) {
      setErrorMessage('Error de red al conectar con el servidor.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '36px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
            <span style={{ backgroundColor: '#fff7ed', color: '#ea580c', padding: '6px 16px', borderRadius: '50px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', display: 'inline-block', marginBottom: '12px', border: '1px solid #fed7aa' }}>
              Atención y Soporte
            </span>
            <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a', margin: '0 0 12px', letterSpacing: '-0.5px' }}>
              Contacto Fundación Lucky
            </h1>
            <p style={{ color: '#64748b', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
              ¿Tienes dudas sobre los procesos de adopción, deseas ser voluntario o coordinar una visita al refugio? Escríbenos y te responderemos a la brevedad.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'flex-start' }}>
            
            {/* Form Box - Connected to PostgreSQL */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
                Envíanos un mensaje
              </h3>
              <p style={{ fontSize: '13.5px', color: '#64748b', marginBottom: '24px' }}>
                Tu mensaje se registra directamente en la base de datos de nuestro equipo.
              </p>

              {submitted ? (
                <div style={{ backgroundColor: '#ecfdf5', borderRadius: '18px', padding: '28px', textAlign: 'center', border: '1.5px solid #a7f3d0' }}>
                  <h4 style={{ fontSize: '18px', fontWeight: 800, color: '#065f46', margin: '0 0 8px' }}>
                    Mensaje recibido con éxito
                  </h4>
                  <p style={{ fontSize: '13.5px', color: '#047857', margin: '0 0 20px', lineHeight: 1.5 }}>
                    Gracias por comunicarte con nosotros. Un voluntario de Fundación Lucky revisará tu mensaje y se contactará contigo por correo o teléfono.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    style={{
                      padding: '10px 22px',
                      borderRadius: '50px',
                      border: 'none',
                      backgroundColor: '#10b981',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '13.5px',
                      cursor: 'pointer'
                    }}
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {errorMessage && (
                    <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: '13px', fontWeight: 600 }}>
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre y apellido"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1.5px solid #cbd5e1',
                        outline: 'none',
                        fontSize: '14px',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="nombre@ejemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1.5px solid #cbd5e1',
                        outline: 'none',
                        fontSize: '14px',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                      Asunto
                    </label>
                    <input
                      type="text"
                      placeholder="Consulta de adopción / Donaciones / Voluntariado"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1.5px solid #cbd5e1',
                        outline: 'none',
                        fontSize: '14px',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                      Mensaje *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Escribe tu mensaje aquí..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1.5px solid #cbd5e1',
                        outline: 'none',
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        resize: 'vertical'
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      marginTop: '6px',
                      padding: '13px',
                      borderRadius: '50px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '14px',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      boxShadow: '0 4px 14px rgba(249, 115, 22, 0.35)',
                      transition: 'all 0.2s'
                    }}
                  >
                    {isSubmitting ? 'Enviando mensaje...' : 'Enviar mensaje'}
                  </button>
                </form>
              )}
            </div>

            {/* Direct Contact & Social Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* WhatsApp Quick Link */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '30px', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(0,0,0,0.03)' }}>
                <h4 style={{ margin: '0 0 4px', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  Atención por WhatsApp
                </h4>
                <span style={{ fontSize: '13px', color: '#059669', fontWeight: 700, display: 'block', marginBottom: '12px' }}>
                  Línea directa para citas de adopción
                </span>
                <p style={{ margin: '0 0 16px', fontSize: '13.5px', color: '#64748b', lineHeight: 1.5 }}>
                  ¿Deseas agendar una cita para conocer a una mascota en persona? Comunícate con nosotros:
                </p>
                <a
                  href="https://wa.me/593991234567?text=Hola%20Fundaci%C3%B3n%20Lucky%2C%20quisiera%20consultar%20sobre%20una%20mascota."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '11px 20px',
                    borderRadius: '50px',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '13.5px',
                    textDecoration: 'none',
                    boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
                  }}
                >
                  Abrir chat en WhatsApp
                </a>
              </div>

              {/* Shelter & Visit Hours + Google Maps Link */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '30px', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(0,0,0,0.03)' }}>
                <h4 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  Ubicación y Horarios del Refugio
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13.5px', color: '#475569', marginBottom: '20px' }}>
                  <div>
                    <strong style={{ color: '#0f172a', display: 'block', marginBottom: '2px' }}>Dirección en Google Maps:</strong>
                    <a 
                      href="https://maps.app.goo.gl/aVjHQy1hmme7mYmc7"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#ea580c', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      <span>Fundación Lucky Bienestar Animal (Abrir en Maps)</span>
                      <span>&rarr;</span>
                    </a>
                  </div>

                  <div>
                    <strong style={{ color: '#0f172a', display: 'block', marginBottom: '2px' }}>Horario de Visitas:</strong>
                    <p style={{ margin: 0, color: '#64748b' }}>Lunes a Sábado: 09:00 AM - 17:00 PM (Previa Cita)</p>
                  </div>

                  <div>
                    <strong style={{ color: '#0f172a', display: 'block', marginBottom: '2px' }}>Correo Oficial:</strong>
                    <p style={{ margin: 0, color: '#64748b' }}>contacto@fundacionlucky.org</p>
                  </div>
                </div>

                {/* Social Networks: Facebook and Instagram only */}
                <div style={{ paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '10px' }}>
                    Redes Sociales Oficiales
                  </span>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <a
                      href="https://www.facebook.com/luckybienestaranimal"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '8px 16px',
                        borderRadius: '50px',
                        backgroundColor: '#f1f5f9',
                        color: '#1877f2',
                        fontWeight: 700,
                        fontSize: '13px',
                        textDecoration: 'none',
                        border: '1px solid #e2e8f0',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <i className="fa-brands fa-facebook-f"></i>
                      <span>Facebook</span>
                    </a>
                    <a
                      href="https://www.instagram.com/luckybienestaranimal"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '8px 16px',
                        borderRadius: '50px',
                        backgroundColor: '#f1f5f9',
                        color: '#e1306c',
                        fontWeight: 700,
                        fontSize: '13px',
                        textDecoration: 'none',
                        border: '1px solid #e2e8f0',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <i className="fa-brands fa-instagram"></i>
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
