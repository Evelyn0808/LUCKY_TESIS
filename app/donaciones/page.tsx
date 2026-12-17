"use client";

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function DonacionesPage() {
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(25);
  const [customAmount, setCustomAmount] = useState('');
  const [copied, setCopied] = useState(false);
  const [showThankYouModal, setShowThankYouModal] = useState(false);

  const bankInfo = {
    banco: "Banco Pichincha",
    tipo: "Cuenta de Ahorros",
    numero: "2205849102",
    titular: "Fundación Lucky Bienestar Animal",
    ruc: "1792837461001",
    correo: "donaciones@fundacionlucky.org"
  };

  const handleCopyBankDetails = () => {
    const text = `DATOS BANCARIOS FUNDACIÓN LUCKY:
Banco: ${bankInfo.banco}
Tipo: ${bankInfo.tipo}
Número: ${bankInfo.numero}
Titular: ${bankInfo.titular}
RUC: ${bankInfo.ruc}
Comprobantes a: ${bankInfo.correo}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const finalAmount = selectedAmount === 'custom' ? (customAmount ? `$${customAmount}` : '$25') : `$${selectedAmount}`;

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '36px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 40px' }}>
            <span style={{ backgroundColor: '#fff7ed', color: '#ea580c', padding: '6px 16px', borderRadius: '50px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', display: 'inline-block', marginBottom: '12px', border: '1px solid #fed7aa' }}>
              Tu aporte salva vidas
            </span>
            <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a', margin: '0 0 12px', letterSpacing: '-0.5px' }}>
              Dona y transforma el destino de un animal rescatado
            </h1>
            <p style={{ color: '#64748b', fontSize: '15.5px', lineHeight: 1.6, margin: 0 }}>
              Somos una organización sin fines de lucro. El 100% de tu donación se destina a cirugías de emergencia, alimentación de calidad y medicamentos para perritos y gatitos rescatados.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'flex-start' }}>
            
            {/* Left Card: Amount selection & Methods */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 16px' }}>
                1. Selecciona el monto de tu aporte
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
                {[10, 25, 50, 100, 200].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
                    style={{
                      padding: '14px 10px',
                      borderRadius: '14px',
                      border: selectedAmount === amt ? '2px solid #f97316' : '1.5px solid #e2e8f0',
                      backgroundColor: selectedAmount === amt ? '#fff7ed' : '#ffffff',
                      color: selectedAmount === amt ? '#ea580c' : '#1e293b',
                      fontWeight: 800,
                      fontSize: '18px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    ${amt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedAmount('custom')}
                  style={{
                    padding: '14px 10px',
                    borderRadius: '14px',
                    border: selectedAmount === 'custom' ? '2px solid #f97316' : '1.5px solid #e2e8f0',
                    backgroundColor: selectedAmount === 'custom' ? '#fff7ed' : '#ffffff',
                    color: selectedAmount === 'custom' ? '#ea580c' : '#1e293b',
                    fontWeight: 700,
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  Otro valor
                </button>
              </div>

              {selectedAmount === 'custom' && (
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>
                    Ingresa el monto que deseas donar (USD)
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontWeight: 800, color: '#94a3b8' }}>$</span>
                    <input
                      type="number"
                      min="1"
                      placeholder="Ej: 35"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px 12px 30px',
                        borderRadius: '12px',
                        border: '1.5px solid #fed7aa',
                        outline: 'none',
                        fontSize: '16px',
                        fontWeight: 700,
                        color: '#1e293b'
                      }}
                    />
                  </div>
                </div>
              )}

              <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '28px 0 16px' }}>
                2. Elige tu canal de pago
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a
                  href={`https://wa.me/593991234567?text=${encodeURIComponent(`¡Hola Fundación Lucky! Deseo registrar una donación de ${finalAmount} para apoyar a los perritos y gatitos rescatados.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '14px',
                    borderRadius: '50px',
                    fontSize: '15px',
                    fontWeight: 800,
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                    boxShadow: '0 6px 18px rgba(249, 115, 22, 0.35)',
                    color: '#ffffff'
                  }}
                >
                  <span>Donar {finalAmount} por WhatsApp 💬</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowThankYouModal(true)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '13px',
                    borderRadius: '50px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #cbd5e1',
                    color: '#1e293b'
                  }}
                >
                  <span>💳 Tarjeta de Crédito / Débito (Datafast)</span>
                </button>

                <a
                  href="https://paypal.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '13px',
                    borderRadius: '50px',
                    fontSize: '14px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    backgroundColor: '#003087',
                    color: '#ffffff',
                    textAlign: 'center'
                  }}
                >
                  <span>Donar con PayPal</span>
                </a>
              </div>
            </div>

            {/* Right Card: Official Bank Account Details */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  🏦 Transferencia Bancaria Directa
                </h3>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669', backgroundColor: '#dcfce7', padding: '4px 10px', borderRadius: '50px' }}>
                  Cuenta Oficial
                </span>
              </div>

              <p style={{ fontSize: '13.5px', color: '#64748b', lineHeight: 1.5, marginBottom: '22px' }}>
                Puedes transferir desde cualquier banco nacional en Ecuador (Pichincha, Guayaquil, Pacífico, Produbanco, etc.):
              </p>

              <div style={{ backgroundColor: '#f8fafc', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', marginBottom: '22px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>Banco:</span>
                    <strong style={{ color: '#0f172a' }}>{bankInfo.banco}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>Tipo de cuenta:</span>
                    <strong style={{ color: '#0f172a' }}>{bankInfo.tipo}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>Número de cuenta:</span>
                    <strong style={{ color: '#ea580c', fontSize: '15px', letterSpacing: '0.5px' }}>{bankInfo.numero}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>Beneficiario:</span>
                    <strong style={{ color: '#0f172a', textAlign: 'right' }}>{bankInfo.titular}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>RUC:</span>
                    <strong style={{ color: '#0f172a' }}>{bankInfo.ruc}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748b' }}>Comprobantes:</span>
                    <strong style={{ color: '#0f172a' }}>{bankInfo.correo}</strong>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyBankDetails}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: '50px',
                  border: '1.5px solid #fed7aa',
                  backgroundColor: copied ? '#ecfdf5' : '#fff7ed',
                  color: copied ? '#059669' : '#c2410c',
                  fontWeight: 800,
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s'
                }}
              >
                <span>{copied ? '✅ ¡Datos copiados al portapapeles!' : '📋 Copiar datos bancarios completos'}</span>
              </button>

              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <img 
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=120&q=80" 
                  alt="Peludito feliz" 
                  style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b', lineHeight: 1.5 }}>
                  Al enviar tu comprobante a <strong style={{ color: '#0f172a' }}>{bankInfo.correo}</strong>, te emitiremos tu certificado de donación deducible.
                </p>
              </div>

            </div>

          </div>

          {/* Testimonial Banner */}
          <div style={{ marginTop: '48px', backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px', border: '1px solid #e2e8f0', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
            <div style={{ maxWidth: '650px' }}>
              <h4 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>
                ¿Prefieres donar insumos físicos o alimento?
              </h4>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                Recibimos comida balanceada para perros y gatos, cobijitas limpias, medicinas veterinarias y artículos de limpieza en nuestro punto de acopio en Quito.
              </p>
            </div>
            <Link
              href="/dashboard-contacto"
              style={{
                backgroundColor: '#f1f5f9',
                color: '#1e293b',
                padding: '12px 24px',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '13.5px',
                textDecoration: 'none',
                border: '1px solid #cbd5e1'
              }}
            >
              Contactar para entrega física &rarr;
            </Link>
          </div>

        </div>
      </main>

      {/* Thank you / Payment Gateway Simulation Modal */}
      {showThankYouModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setShowThankYouModal(false)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '460px',
              width: '100%',
              padding: '36px 32px',
              textAlign: 'center',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>💳</div>
            <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>
              Pasarela de Pago Electrónico
            </h3>
            <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, margin: '0 0 24px' }}>
              Has seleccionado una donación de <strong style={{ color: '#ea580c' }}>{finalAmount}</strong>. Para coordinar el enlace de cobro seguro con tarjeta de crédito o débito, puedes escribirnos directamente a nuestro canal oficial.
            </p>
            <a
              href={`https://wa.me/593991234567?text=${encodeURIComponent(`Hola Fundación Lucky, deseo el link de pago con tarjeta para donar ${finalAmount}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                padding: '13px',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '14px',
                textDecoration: 'none',
                marginBottom: '10px'
              }}
            >
              Solicitar Enlace de Pago Seguro 🔒
            </a>
            <button
              onClick={() => setShowThankYouModal(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#64748b',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '6px'
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
