'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface UserSession {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string | null;
}

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Consultar si hay una sesión activa y leer avatar de DB
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          if (data.user?.avatar) {
            setAvatar(data.user.avatar);
          } else {
            // fallback localStorage si aún no se había recargado
            const local = localStorage.getItem('lucky_user_avatar');
            if (local) setAvatar(local);
          }
        }
      } catch (err) {
        console.error('Error verificando sesión:', err);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      router.push('/');
      router.refresh();
    } catch (err) {
      console.error('Error cerrando sesión:', err);
    }
  };

  const firstName = user?.name ? user.name.split(' ')[0] : 'Usuario';
  const initial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <header className="main-header" style={{ padding: '0.9rem 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
      
      {/* 1. Logo & Brand */}
      <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img 
            src="/logo.png" 
            alt="Logo Fundación Lucky" 
            className="logo-header" 
            style={{ width: '46px', height: '46px', objectFit: 'contain', borderRadius: '50%', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} 
          />
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: 0, color: '#1f2937', letterSpacing: '-0.3px', whiteSpace: 'nowrap' }}>
            Fundación Lucky
          </h2>
        </Link>
      </div>

      {/* 2. Main Navigation Links */}
      <nav className="main-nav" style={{ margin: '0 10px' }}>
        <ul style={{ display: 'flex', alignItems: 'center', gap: '20px', listStyle: 'none', margin: 0, padding: 0, flexWrap: 'wrap' }}>
          <li><Link href="/" className="nav-link-item">Inicio</Link></li>
          <li><Link href="/catalogo" className="nav-link-item">Nuestros animales</Link></li>
          <li><Link href="/apadrinar" className="nav-link-item">Apadrinar</Link></li>
          <li><Link href="/anuncios" className="nav-link-item">Anuncios</Link></li>
          <li><Link href="/blog" className="nav-link-item">Blog</Link></li>
          <li><Link href="/dashboard-contacto" className="nav-link-item">Contacto</Link></li>
        </ul>
      </nav>

      {/* 3. Header Action Buttons - Spaced & Aesthetic */}
      <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: 'auto' }}>
        {!loading && (
          <>
            {user ? (
              // Usuario con sesión iniciada: Grupo estético y espacioso
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                
                {/* Botón Administrador (si es ADMIN) */}
                {user.role === 'ADMIN' && (
                  <Link 
                    href="/gestion-mascotas" 
                    className="nav-admin-badge"
                    title="Panel de Gestión de Mascotas"
                    style={{
                      background: 'rgba(234, 88, 12, 0.1)',
                      color: '#ea580c',
                      padding: '7px 14px',
                      borderRadius: '50px',
                      fontSize: '13px',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      textDecoration: 'none',
                      border: '1px solid rgba(234, 88, 12, 0.25)',
                      transition: 'all 0.2s ease',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <span>⚙️</span>
                    <span>Admin</span>
                  </Link>
                )}

                {/* Pill de Usuario Elegante (Foto/Inicial + Nombre) */}
                <Link 
                  href="/perfil" 
                  className="nav-user-pill"
                  title="Ver Mi Perfil"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '9px',
                    padding: '5px 14px 5px 6px',
                    background: '#ffffff',
                    borderRadius: '50px',
                    border: '1.5px solid #fed7aa',
                    textDecoration: 'none',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {/* Foto de perfil o Inicial */}
                  {avatar ? (
                    <img 
                      src={avatar} 
                      alt="Avatar" 
                      style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #f97316' }} 
                    />
                  ) : (
                    <div style={{ 
                      width: '32px', 
                      height: '32px', 
                      borderRadius: '50%', 
                      background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', 
                      color: '#ffffff', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      fontSize: '14px', 
                      fontWeight: 800 
                    }}>
                      {initial}
                    </div>
                  )}
                  
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#1f2937' }}>
                    {firstName}
                  </span>
                </Link>

                {/* Botón Salir (Discreto y elegante) */}
                <button 
                  onClick={handleLogout} 
                  title="Cerrar Sesión"
                  style={{
                    background: '#f3f4f6',
                    border: '1px solid #e5e7eb',
                    color: '#6b7280',
                    padding: '7px 12px',
                    borderRadius: '50px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#dc2626')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#6b7280')}
                >
                  Salir
                </button>
              </div>
            ) : (
              // Usuario visitante sin sesión
              <Link 
                href="/iniciar-sesion" 
                style={{
                  fontSize: '14.5px',
                  fontWeight: 700,
                  color: '#1f2937',
                  padding: '8px 16px',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                Iniciar Sesión
              </Link>
            )}
          </>
        )}

        {/* Botón Donar Ahora - Destacado y con tamaño óptimo */}
        <Link 
          href="/donaciones" 
          className="btn-primary" 
          style={{
            padding: '9px 20px',
            borderRadius: '50px',
            fontSize: '14px',
            fontWeight: 800,
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(249, 115, 22, 0.25)',
            letterSpacing: '0.2px'
          }}
        >
          Donar Ahora ❤️
        </Link>
      </div>

    </header>
  );
}
