'use client';

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  createdAt: string;
}

interface VisitedPet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: string;
  imageUrl: string;
  visitedAt: string;
}

export default function PerfilPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // States
  const [user, setUser] = useState<UserData | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'datos' | 'visitadas' | 'solicitudes' | 'apadrinar'>('datos');
  const [visitedPets, setVisitedPets] = useState<VisitedPet[]>([]);
  
  // Feedback
  const [notification, setNotification] = useState<string | null>(null);

  // Edit profile states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // 1. Cargar usuario
    async function loadUser() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
            setName(data.user.name || '');
            setPhone(data.user.phone || '');
            if (data.user.avatar) {
              setAvatar(data.user.avatar);
              localStorage.setItem('lucky_user_avatar', data.user.avatar);
            }
          }
        }
      } catch (err) {
        console.error('Error cargando perfil:', err);
      } finally {
        setLoading(false);
      }
    }
    loadUser();

    // 2. Cargar foto de perfil de localStorage como fallback
    try {
      const savedAvatar = localStorage.getItem('lucky_user_avatar');
      if (savedAvatar && !avatar) {
        setAvatar(savedAvatar);
      }
    } catch (e) {
      console.warn('Error leyendo avatar:', e);
    }

    // 3. Cargar mascotas visitadas
    try {
      const stored = localStorage.getItem('lucky_visited_pets');
      if (stored) {
        setVisitedPets(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Error leyendo mascotas visitadas:', e);
    }
  }, []);

  // Manejador para subir foto de perfil y guardarla en PostgreSQL
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen válido (JPG, PNG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar los 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (uploadEvent) => {
      const base64 = uploadEvent.target?.result as string;
      setAvatar(base64);

      try {
        localStorage.setItem('lucky_user_avatar', base64);
        
        // Guardar en la Base de Datos PostgreSQL
        const res = await fetch('/api/user/profile', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ avatar: base64 }),
        });

        if (res.ok) {
          showNotification('Foto guardada correctamente en la base de datos.');
        } else {
          showNotification('Foto guardada temporalmente.');
        }
      } catch (err) {
        console.warn('Error guardando en BD:', err);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setAvatar(null);
    localStorage.removeItem('lucky_user_avatar');

    try {
      await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatar: null }),
      });
      showNotification('Foto eliminada de la base de datos.');
    } catch (err) {
      showNotification('Foto eliminada.');
    }
  };

  // Guardar datos personales (nombre y teléfono) en PostgreSQL
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showNotification('El nombre no puede estar vacío.');
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim() }),
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setName(data.user.name || '');
        setPhone(data.user.phone || '');
        showNotification('Cambios guardados correctamente.');
      } else {
        const errData = await res.json();
        showNotification(errData.error || 'Error al guardar los cambios.');
      }
    } catch (err) {
      showNotification('Error de conexión al guardar los cambios.');
    } finally {
      setIsSaving(false);
    }
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
      router.refresh();
    } catch (err) {
      console.error('Error cerrando sesión:', err);
    }
  };

  const handleClearVisited = () => {
    localStorage.removeItem('lucky_visited_pets');
    setVisitedPets([]);
    showNotification('Historial de mascotas visitadas limpiado.');
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontSize: '16px', color: '#64748b', fontWeight: 600 }}>Cargando perfil...</p>
        </div>
        <Footer />
      </>
    );
  }

  // Si no ha iniciado sesión
  if (!user) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '75vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', background: '#fafaf9' }}>
          <div style={{ maxWidth: '440px', width: '100%', textAlign: 'center', background: '#ffffff', padding: '48px 36px', borderRadius: '28px', boxShadow: '0 16px 40px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '24px', color: '#1f2937', marginBottom: '8px', fontWeight: 800 }}>Inicia Sesión</h2>
            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '28px', lineHeight: 1.6 }}>
              Para ver tu perfil de usuario, editar tus datos y revisar tus mascotas visitadas, inicia sesión con tu cuenta.
            </p>
            <Link href="/iniciar-sesion" className="btn-primary" style={{ display: 'block', width: '100%', padding: '13px', textAlign: 'center', fontWeight: 700, borderRadius: '50px' }}>
              Iniciar Sesión
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const formattedDate = new Date(user.createdAt).toLocaleDateString('es-EC', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const initial = user.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '85vh', backgroundColor: '#f8fafc', padding: '36px 20px 80px', fontFamily: "'Outfit', sans-serif" }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          
          {/* Toast Notification (No emojis) */}
          {notification && (
            <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 99999, background: '#0f172a', color: '#ffffff', padding: '12px 24px', borderRadius: '50px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', animation: 'fadeIn 0.25s ease' }}>
              <span>{notification}</span>
            </div>
          )}

          {/* HERO PROFILE CARD */}
          <div style={{ background: '#ffffff', borderRadius: '28px', overflow: 'hidden', boxShadow: '0 12px 36px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', marginBottom: '32px' }}>
            
            {/* 1. Cover Gradient Banner */}
            <div style={{ 
              height: '170px', 
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: '20px', right: '24px' }}>
                <span style={{ 
                  background: 'rgba(255, 255, 255, 0.15)', 
                  backdropFilter: 'blur(10px)', 
                  color: '#ffffff', 
                  padding: '6px 16px', 
                  borderRadius: '50px', 
                  fontSize: '12.5px', 
                  fontWeight: 700, 
                  letterSpacing: '0.4px',
                  border: '1px solid rgba(255, 255, 255, 0.25)'
                }}>
                  ID de Usuario: #{user.id}
                </span>
              </div>
            </div>

            {/* 2. Main Profile Info Row */}
            <div style={{ padding: '0 36px 32px', position: 'relative' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px', marginTop: '-60px' }}>
                
                {/* Avatar with Upload Photo Option */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap' }}>
                  
                  {/* Photo Container */}
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    title="Haz clic para cambiar tu foto de perfil"
                    style={{ 
                      position: 'relative', 
                      width: '124px', 
                      height: '124px', 
                      borderRadius: '50%', 
                      background: '#ffffff',
                      border: '4px solid #ffffff', 
                      boxShadow: '0 10px 28px rgba(0,0,0,0.15)',
                      cursor: 'pointer',
                      overflow: 'hidden'
                    }}
                  >
                    {avatar ? (
                      <img 
                        src={avatar} 
                        alt={user.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                    ) : (
                      <div style={{ 
                        width: '100%', 
                        height: '100%', 
                        background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)', 
                        color: '#334155', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        fontSize: '44px', 
                        fontWeight: 800 
                      }}>
                        {initial}
                      </div>
                    )}

                    {/* Camera Overlay Badge (No emojis) */}
                    <div style={{ 
                      position: 'absolute', 
                      bottom: 0, 
                      left: 0, 
                      right: 0, 
                      background: 'rgba(15, 23, 42, 0.75)', 
                      backdropFilter: 'blur(4px)', 
                      color: '#ffffff', 
                      fontSize: '11px', 
                      fontWeight: 700, 
                      textAlign: 'center', 
                      padding: '5px 0 6px'
                    }}>
                      <span>Cambiar foto</span>
                    </div>

                    {/* Hidden Native File Input */}
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handlePhotoUpload} 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                    />
                  </div>

                  {/* Name & Badges */}
                  <div style={{ paddingBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <h1 style={{ fontSize: '28px', margin: 0, color: '#0f172a', fontWeight: 800, letterSpacing: '-0.5px' }}>
                        {user.name}
                      </h1>
                      <span style={{ 
                        background: user.role === 'ADMIN' ? '#fee2e2' : '#f1f5f9', 
                        color: user.role === 'ADMIN' ? '#b91c1c' : '#334155', 
                        padding: '4px 14px', 
                        borderRadius: '50px', 
                        fontSize: '12px', 
                        fontWeight: 800,
                        border: '1px solid #e2e8f0'
                      }}>
                        {user.role === 'ADMIN' ? 'Administrador' : 'Adoptante Verificado'}
                      </span>
                    </div>

                    <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: '14.5px' }}>
                      {user.email} {user.phone && ` • ${user.phone}`}
                    </p>
                    <p style={{ margin: '3px 0 0', color: '#94a3b8', fontSize: '13px' }}>
                      Miembro de Fundación Lucky desde el {formattedDate}
                    </p>

                    {/* Reset photo button if custom avatar exists */}
                    {avatar && (
                      <button 
                        onClick={handleRemovePhoto} 
                        style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '12px', cursor: 'pointer', padding: '4px 0', textDecoration: 'underline' }}
                      >
                        Quitar foto personalizada
                      </button>
                    )}
                  </div>

                </div>

                {/* Right Action Buttons */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '6px' }}>
                  {user.role === 'ADMIN' && (
                    <Link 
                      href="/gestion-mascotas" 
                      className="btn-primary" 
                      style={{ padding: '10px 22px', fontSize: '14px', borderRadius: '50px', display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                    >
                      <span>Panel de Gestión</span>
                    </Link>
                  )}
                  <button 
                    onClick={handleLogout}
                    style={{ padding: '10px 20px', background: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0', borderRadius: '50px', fontWeight: 700, fontSize: '13.5px', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#dc2626')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
                  >
                    Cerrar Sesión
                  </button>
                </div>

              </div>

              {/* 3. Stat Cards Row (No emojis) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginTop: '28px', paddingTop: '24px', borderTop: '1px solid #f1f5f9' }}>
                
                <div style={{ background: '#f8fafc', padding: '16px 20px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#64748b', display: 'block', marginBottom: '4px' }}>
                    Mascotas Visitadas
                  </span>
                  <h3 style={{ fontSize: '26px', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                    {visitedPets.length}
                  </h3>
                </div>

                <div style={{ background: '#f8fafc', padding: '16px 20px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#64748b', display: 'block', marginBottom: '4px' }}>
                    Solicitudes de Adopción
                  </span>
                  <h3 style={{ fontSize: '26px', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                    Al día
                  </h3>
                </div>

                <div style={{ background: '#f8fafc', padding: '16px 20px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#64748b', display: 'block', marginBottom: '4px' }}>
                    Estado de Cuenta
                  </span>
                  <h3 style={{ fontSize: '26px', fontWeight: 800, margin: 0, color: '#059669' }}>
                    Activo
                  </h3>
                </div>

              </div>

            </div>
          </div>

          {/* TAB NAVIGATION PILLS (No emojis) */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('datos')}
              style={{
                padding: '12px 24px',
                borderRadius: '50px',
                border: 'none',
                background: activeTab === 'datos' ? '#0f172a' : '#ffffff',
                color: activeTab === 'datos' ? '#ffffff' : '#475569',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: activeTab === 'datos' ? '0 4px 14px rgba(15, 23, 42, 0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              <span>Mis Datos Personales</span>
            </button>

            <button
              onClick={() => setActiveTab('visitadas')}
              style={{
                padding: '12px 24px',
                borderRadius: '50px',
                border: 'none',
                background: activeTab === 'visitadas' ? '#0f172a' : '#ffffff',
                color: activeTab === 'visitadas' ? '#ffffff' : '#475569',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: activeTab === 'visitadas' ? '0 4px 14px rgba(15, 23, 42, 0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              <span>Mascotas Visitadas ({visitedPets.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('solicitudes')}
              style={{
                padding: '12px 24px',
                borderRadius: '50px',
                border: 'none',
                background: activeTab === 'solicitudes' ? '#0f172a' : '#ffffff',
                color: activeTab === 'solicitudes' ? '#ffffff' : '#475569',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: activeTab === 'solicitudes' ? '0 4px 14px rgba(15, 23, 42, 0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              <span>Mis Solicitudes</span>
            </button>

            <button
              onClick={() => setActiveTab('apadrinar')}
              style={{
                padding: '12px 24px',
                borderRadius: '50px',
                border: 'none',
                background: activeTab === 'apadrinar' ? '#0f172a' : '#ffffff',
                color: activeTab === 'apadrinar' ? '#ffffff' : '#475569',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: activeTab === 'apadrinar' ? '0 4px 14px rgba(15, 23, 42, 0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              <span>Mis Apadrinamientos</span>
            </button>
          </div>

          {/* TAB CONTENT 1: Mis Datos Personales (Editable & Connected to PostgreSQL) */}
          {activeTab === 'datos' && (
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '36px', boxShadow: '0 8px 24px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0', maxWidth: '640px' }}>
              <h3 style={{ fontSize: '20px', color: '#0f172a', marginBottom: '6px', fontWeight: 800 }}>
                Información de Perfil
              </h3>
              <p style={{ fontSize: '13.5px', color: '#64748b', marginBottom: '24px' }}>
                Actualiza tu nombre y número telefónico. Los cambios se sincronizan directamente con la base de datos de PostgreSQL.
              </p>

              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre y apellido"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                      color: '#0f172a',
                      fontFamily: 'inherit',
                      backgroundColor: '#ffffff'
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#f97316')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = '#cbd5e1')}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Correo Electrónico (Verificado)
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      background: '#f8fafc',
                      color: '#64748b',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                      cursor: 'not-allowed'
                    }}
                  />
                  <span style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px', display: 'block' }}>
                    El correo electrónico está validado por código de seguridad y no se puede modificar.
                  </span>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Número Celular / Teléfono de Contacto
                  </label>
                  <input
                    type="tel"
                    placeholder="Ej: +593 99 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                      color: '#0f172a',
                      fontFamily: 'inherit',
                      backgroundColor: '#ffffff'
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#f97316')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = '#cbd5e1')}
                  />
                </div>

                <div style={{ paddingTop: '8px' }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={isSaving}
                    style={{
                      padding: '12px 28px',
                      borderRadius: '50px',
                      fontWeight: 800,
                      fontSize: '14px',
                      cursor: isSaving ? 'not-allowed' : 'pointer',
                      border: 'none',
                      background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                      color: '#ffffff',
                      boxShadow: '0 4px 14px rgba(249, 115, 22, 0.3)'
                    }}
                  >
                    {isSaving ? 'Guardando cambios...' : 'Guardar cambios'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB CONTENT 2: Mascotas Visitadas */}
          {activeTab === 'visitadas' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '20px', color: '#0f172a', margin: 0, fontWeight: 800 }}>
                  Peluditos que has visto recientemente
                </h3>
                {visitedPets.length > 0 && (
                  <button 
                    onClick={handleClearVisited} 
                    style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '13px', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Limpiar historial
                  </button>
                )}
              </div>

              {visitedPets.length === 0 ? (
                <div style={{ background: '#ffffff', borderRadius: '24px', padding: '60px 24px', textAlign: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '18px', color: '#0f172a', fontWeight: 800 }}>
                    Aún no has explorado mascotas
                  </h4>
                  <p style={{ margin: '0 0 20px', fontSize: '14px', color: '#64748b' }}>
                    Entra a nuestro catálogo de adopción y cada perrito o gatito que veas se registrará aquí.
                  </p>
                  <Link href="/catalogo" className="btn-primary" style={{ padding: '11px 26px', borderRadius: '50px', textDecoration: 'none' }}>
                    Ver Catálogo de Adopción
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '22px' }}>
                  {visitedPets.map((pet) => (
                    <div 
                      key={pet.id} 
                      style={{ 
                        background: '#ffffff', 
                        borderRadius: '22px', 
                        overflow: 'hidden', 
                        boxShadow: '0 8px 24px rgba(0,0,0,0.04)', 
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      <div style={{ height: '180px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                        <img 
                          src={pet.imageUrl} 
                          alt={pet.name} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)', color: '#c2410c', padding: '3px 10px', borderRadius: '50px', fontSize: '11.5px', fontWeight: 800 }}>
                          {pet.species}
                        </span>
                      </div>

                      <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <h4 style={{ margin: '0 0 4px', fontSize: '18px', color: '#0f172a', fontWeight: 800 }}>
                            {pet.name}
                          </h4>
                          <p style={{ margin: '0 0 16px', fontSize: '13px', color: '#64748b' }}>
                            {pet.breed} • {pet.age}
                          </p>
                        </div>

                        <Link 
                          href={`/catalogo/${pet.id}`} 
                          className="btn-primary" 
                          style={{ 
                            display: 'block', 
                            textAlign: 'center', 
                            padding: '9px 12px', 
                            fontSize: '13px', 
                            borderRadius: '50px',
                            fontWeight: 700,
                            textDecoration: 'none'
                          }}
                        >
                          Ver ficha de {pet.name} &rarr;
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT 3: Mis Solicitudes de Adopción */}
          {activeTab === 'solicitudes' && (
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '36px', boxShadow: '0 8px 24px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '20px', color: '#0f172a', marginBottom: '18px', fontWeight: 800 }}>
                Tus Solicitudes de Adopción
              </h3>
              <div style={{ padding: '36px 24px', background: '#f8fafc', borderRadius: '20px', textAlign: 'center', border: '1px dashed #cbd5e1' }}>
                <h4 style={{ margin: '0 0 6px', color: '#0f172a', fontSize: '17px', fontWeight: 700 }}>
                  No tienes solicitudes en proceso
                </h4>
                <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '480px', margin: '0 auto 20px', lineHeight: 1.5 }}>
                  Cuando elijas una mascota en el catálogo y agendes una cita, podrás ver aquí el seguimiento de tu proceso de adopción.
                </p>
                <Link href="/catalogo" className="btn-primary" style={{ padding: '10px 24px', borderRadius: '50px', fontSize: '14px', textDecoration: 'none' }}>
                  Conocer animales disponibles
                </Link>
              </div>
            </div>
          )}

          {/* TAB CONTENT 4: Mis Apadrinamientos */}
          {activeTab === 'apadrinar' && (
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '36px', boxShadow: '0 8px 24px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '20px', color: '#0f172a', marginBottom: '18px', fontWeight: 800 }}>
                Programa de Padrinos y Madrinas
              </h3>
              <div style={{ padding: '36px 28px', background: '#fff7ed', borderRadius: '20px', border: '1.5px dashed #fed7aa', textAlign: 'center' }}>
                <h4 style={{ margin: '0 0 8px', color: '#c2410c', fontSize: '18px', fontWeight: 800 }}>
                  ¿Deseas apadrinar a un peludito?
                </h4>
                <p style={{ color: '#7c2d12', fontSize: '14px', maxWidth: '540px', margin: '0 auto 22px', lineHeight: 1.6 }}>
                  Tu aporte mensual asegura alimentación especial, atención veterinaria y medicinas para un perrito o gatito rescatado mientras espera a su familia definitiva.
                </p>
                <Link href="/apadrinar" className="btn-primary" style={{ padding: '11px 26px', borderRadius: '50px', fontSize: '14px', textDecoration: 'none' }}>
                  Ver Mascotas para Apadrinar
                </Link>
              </div>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
