"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface Animal {
  id: string;
  name: string;
  species: string;
  breed: string | null;
  age: string | null;
  sex?: string | null;
  size?: string | null;
  description: string | null;
  imageUrl: string | null;
  galleryUrls?: string[];
  status: 'DISPONIBLE' | 'PENDIENTE' | 'ADOPTADO' | string;
  isVaccinated?: boolean;
  isSterilized?: boolean;
  createdAt: string;
}

interface DashboardStats {
  animals: {
    total: number;
    disponibles: number;
    pendientes: number;
    adoptados: number;
    perros: number;
    gatos: number;
    otros: number;
    vaccinatedCount: number;
    sterilizedCount: number;
  };
  applications: { total: number; pending: number };
  users: { total: number };
  donations: { total: number };
  views: { total: number };
}

export default function GestionMascotasPage() {
  // Data states
  const [animales, setAnimales] = useState<Animal[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState<'TODOS' | 'Perro' | 'Gato' | 'Otro'>('TODOS');
  const [statusFilter, setStatusFilter] = useState<'TODOS' | 'DISPONIBLE' | 'PENDIENTE' | 'ADOPTADO'>('TODOS');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);

  // Delete confirmation modal state
  const [animalToDelete, setAnimalToDelete] = useState<Animal | null>(null);

  // Toast notification
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    species: 'Perro',
    breed: '',
    age: '',
    sex: 'Macho',
    size: 'Mediano',
    status: 'DISPONIBLE',
    description: '',
    isVaccinated: true,
    isSterilized: true,
  });

  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [galeria1, setGaleria1] = useState<string | null>(null);
  const [galeria2, setGaleria2] = useState<string | null>(null);
  const [galeria3, setGaleria3] = useState<string | null>(null);

  const mainFileInputRef = useRef<HTMLInputElement>(null);

  // Fetch initial data
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setIsLoading(true);
    await Promise.all([fetchAnimals(), fetchStats()]);
    setIsLoading(false);
  };

  const fetchAnimals = async () => {
    try {
      const res = await fetch('/api/animales');
      if (res.ok) {
        const data = await res.json();
        setAnimales(data);
      }
    } catch (err) {
      console.error('Error fetching animals:', err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  // Open modal for Create
  const handleOpenCreateModal = () => {
    setEditingAnimal(null);
    setFormData({
      name: '',
      species: 'Perro',
      breed: '',
      age: '',
      sex: 'Macho',
      size: 'Mediano',
      status: 'DISPONIBLE',
      description: '',
      isVaccinated: true,
      isSterilized: true,
    });
    setImageBase64(null);
    setGaleria1(null);
    setGaleria2(null);
    setGaleria3(null);
    setIsModalOpen(true);
  };

  // Open modal for Edit
  const handleOpenEditModal = (animal: Animal) => {
    setEditingAnimal(animal);
    setFormData({
      name: animal.name,
      species: animal.species,
      breed: animal.breed || '',
      age: animal.age || '',
      sex: animal.sex || 'Macho',
      size: animal.size || 'Mediano',
      status: animal.status,
      description: animal.description || '',
      isVaccinated: animal.isVaccinated !== false,
      isSterilized: animal.isSterilized !== false,
    });
    setImageBase64(animal.imageUrl || null);
    setGaleria1(animal.galleryUrls?.[0] || null);
    setGaleria2(animal.galleryUrls?.[1] || null);
    setGaleria3(animal.galleryUrls?.[2] || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAnimal(null);
  };

  // Handle Photo Uploads with Live Preview
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('La imagen principal no debe exceder 5MB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => setImageBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleGalleryChange = (setter: React.Dispatch<React.SetStateAction<string | null>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Form Submit (Save or Update in PostgreSQL)
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Por favor escribe el nombre de la mascota', 'error');
      return;
    }

    setIsSubmitting(true);
    const payload = {
      ...formData,
      imageUrl: imageBase64,
      galleryUrls: [galeria1, galeria2, galeria3].filter(Boolean),
    };

    try {
      if (editingAnimal) {
        // UPDATE existing
        const res = await fetch(`/api/animales/${editingAnimal.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const updated = await res.json();
          setAnimales(animales.map((a) => (a.id === updated.id ? updated : a)));
          closeModal();
          showToast(`${updated.name} actualizado en la base de datos.`, 'success');
          fetchStats();
        } else {
          const err = await res.json();
          showToast(`Error al actualizar: ${err.error || 'Verifica permisos'}`, 'error');
        }
      } else {
        // CREATE new
        const res = await fetch('/api/animales', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const created = await res.json();
          setAnimales([created, ...animales]);
          closeModal();
          showToast(`${created.name} registrado en la base de datos.`, 'success');
          fetchStats();
        } else {
          const err = await res.json();
          showToast(`Error al guardar: ${err.error || 'Verifica los campos'}`, 'error');
        }
      }
    } catch (error) {
      console.error('Error saving animal:', error);
      showToast('Error de conexión al guardar en la base de datos', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fast Status Change directly from Table or Card
  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/animales/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setAnimales(animales.map((a) => (a.id === id ? { ...a, status: newStatus } : a)));
        showToast(`Estado actualizado a ${newStatus} en PostgreSQL`, 'success');
        fetchStats();
      } else {
        showToast('No tienes permisos de Administrador para cambiar estado', 'error');
      }
    } catch (error) {
      console.error('Error changing status:', error);
      showToast('Error al conectar con la base de datos', 'error');
    }
  };

  // Custom Delete with Confirmation
  const confirmDeleteAnimal = async () => {
    if (!animalToDelete) return;
    try {
      const res = await fetch(`/api/animales/${animalToDelete.id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setAnimales(animales.filter((a) => a.id !== animalToDelete.id));
        showToast(`"${animalToDelete.name}" fue eliminado de la base de datos`, 'info');
        setAnimalToDelete(null);
        fetchStats();
      } else {
        const data = await res.json();
        showToast(data.error || 'Error al eliminar el animal', 'error');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      showToast('Error de red al eliminar', 'error');
    }
  };

  // Filtered Animals
  const filteredAnimales = animales.filter((animal) => {
    const matchSearch =
      animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (animal.breed && animal.breed.toLowerCase().includes(searchTerm.toLowerCase())) ||
      animal.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (animal.age && animal.age.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchSpecies =
      speciesFilter === 'TODOS'
        ? true
        : speciesFilter === 'Otro'
        ? animal.species.toLowerCase() !== 'perro' && animal.species.toLowerCase() !== 'gato'
        : animal.species.toLowerCase() === speciesFilter.toLowerCase();

    const matchStatus = statusFilter === 'TODOS' ? true : animal.status === statusFilter;

    return matchSearch && matchSpecies && matchStatus;
  });

  // Calculate quick stats if API response pending
  const totalCount = animales.length;
  const disponiblesCount = animales.filter((a) => a.status === 'DISPONIBLE').length;
  const pendientesCount = animales.filter((a) => a.status === 'PENDIENTE').length;
  const adoptadosCount = animales.filter((a) => a.status === 'ADOPTADO').length;
  const perrosCount = animales.filter((a) => a.species.toLowerCase() === 'perro').length;
  const gatosCount = animales.filter((a) => a.species.toLowerCase() === 'gato').length;
  const otrosCount = totalCount - (perrosCount + gatosCount);

  const disponiblesPercent = totalCount > 0 ? Math.round((disponiblesCount / totalCount) * 100) : 0;
  const adoptadosPercent = totalCount > 0 ? Math.round((adoptadosCount / totalCount) * 100) : 0;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#1e293b', fontFamily: "'Outfit', sans-serif" }}>
      {/* TOAST FLOATING NOTIFICATION */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: '24px',
            right: '24px',
            zIndex: 99999,
            backgroundColor: toast.type === 'error' ? '#ef4444' : toast.type === 'info' ? '#3b82f6' : '#1e293b',
            color: '#ffffff',
            padding: '14px 24px',
            borderRadius: '50px',
            boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
            fontSize: '14px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            animation: 'fadeIn 0.25s ease-out',
          }}
        >
          <span>{toast.message}</span>
        </div>
      )}

      {/* TOP NAVIGATION / EXECUTIVE BAR */}
      <header
        style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          padding: '16px 28px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          
          {/* Brand & Subtitle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontSize: '22px',
                  boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)',
                }}
              >
                🐾
              </div>
              <div>
                <h1 style={{ fontSize: '18px', fontWeight: 800, margin: 0, color: '#0f172a', letterSpacing: '-0.3px' }}>
                  Fundación Lucky
                </h1>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                  Panel de Gestión & Dashboard
                </span>
              </div>
            </Link>

            <span
              style={{
                backgroundColor: '#ecfdf5',
                color: '#059669',
                padding: '4px 10px',
                borderRadius: '50px',
                fontSize: '11.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                border: '1px solid #a7f3d0',
                marginLeft: '12px',
              }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              PostgreSQL Conectado
            </span>
          </div>

          {/* Quick Links & CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              href="/"
              style={{
                padding: '8px 16px',
                borderRadius: '50px',
                fontSize: '13.5px',
                fontWeight: 700,
                color: '#64748b',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              Inicio
            </Link>

            <Link
              href="/catalogo"
              target="_blank"
              style={{
                padding: '8px 16px',
                borderRadius: '50px',
                fontSize: '13.5px',
                fontWeight: 700,
                color: '#64748b',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span>Catálogo Público</span>
              <span style={{ fontSize: '12px' }}>↗</span>
            </Link>

            <Link
              href="/perfil"
              style={{
                padding: '8px 16px',
                borderRadius: '50px',
                fontSize: '13.5px',
                fontWeight: 700,
                color: '#ea580c',
                backgroundColor: '#fff7ed',
                border: '1px solid #ffedd5',
                textDecoration: 'none',
              }}
            >
              Mi Perfil
            </Link>

            <button
              onClick={handleOpenCreateModal}
              style={{
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                color: '#ffffff',
                border: 'none',
                padding: '10px 22px',
                borderRadius: '50px',
                fontWeight: 800,
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(249, 115, 22, 0.35)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <span style={{ fontSize: '16px' }}>+</span>
              <span>Registrar Mascota</span>
            </button>
          </div>

        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 24px 80px' }}>
        
        {/* DASHBOARD HERO BANNER */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%)',
            borderRadius: '24px',
            padding: '32px 36px',
            color: '#ffffff',
            marginBottom: '32px',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 12px 36px rgba(15, 23, 42, 0.15)',
          }}
        >
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '750px' }}>
            <span
              style={{
                background: 'rgba(249, 115, 22, 0.25)',
                color: '#fdba74',
                padding: '5px 14px',
                borderRadius: '50px',
                fontSize: '12px',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
                display: 'inline-block',
                marginBottom: '12px',
                border: '1px solid rgba(249, 115, 22, 0.4)',
              }}
            >
              Control Central de Adopciones & Refugio
            </span>
            <h2 style={{ fontSize: '32px', fontWeight: 800, margin: '0 0 10px', color: '#ffffff', letterSpacing: '-0.5px' }}>
              Dashboard de Gestión Integral
            </h2>
            <p style={{ margin: 0, color: '#cbd5e1', fontSize: '15px', lineHeight: 1.6 }}>
              Visualiza estadísticas en tiempo real, controla el estado clínico y de adopción de cada peludito, y administra la base de datos PostgreSQL de forma centralizada.
            </p>
          </div>

          {/* Decorative element */}
          <div
            style={{
              position: 'absolute',
              right: '-40px',
              bottom: '-40px',
              fontSize: '180px',
              opacity: 0.08,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            🐾
          </div>
        </div>

        {/* 1. EXECUTIVE KPI STAT CARDS */}
        <section style={{ marginBottom: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            
            {/* Card 1: Total Mascotas */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '24px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px rgba(0,0,0,0.03)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Total Refugio
                </span>
                <span
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '12px',
                    backgroundColor: '#ffedd5',
                    color: '#c2410c',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                  }}
                >
                  🐶
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <h3 style={{ fontSize: '34px', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                  {totalCount}
                </h3>
                <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>rescatados</span>
              </div>
              <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '10px', fontSize: '12.5px', color: '#64748b', fontWeight: 700 }}>
                <span>🐶 {perrosCount} perros</span>
                <span>•</span>
                <span>🐱 {gatosCount} gatos</span>
                {otrosCount > 0 && <span>• 🐰 {otrosCount}</span>}
              </div>
            </div>

            {/* Card 2: Disponibles */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '24px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px rgba(0,0,0,0.03)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Disponibles
                </span>
                <span
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '12px',
                    backgroundColor: '#dcfce7',
                    color: '#16a34a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                  }}
                >
                  🟢
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <h3 style={{ fontSize: '34px', fontWeight: 800, margin: 0, color: '#059669' }}>
                  {disponiblesCount}
                </h3>
                <span style={{ fontSize: '13px', color: '#059669', fontWeight: 700, backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '50px' }}>
                  {disponiblesPercent}% del total
                </span>
              </div>
              <p style={{ margin: '14px 0 0', paddingTop: '12px', borderTop: '1px solid #f1f5f9', fontSize: '12.5px', color: '#64748b' }}>
                Listos para encontrar un hogar responsable
              </p>
            </div>

            {/* Card 3: En Proceso / Pendientes */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '24px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px rgba(0,0,0,0.03)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  En Trámite
                </span>
                <span
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '12px',
                    backgroundColor: '#fef3c7',
                    color: '#d97706',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                  }}
                >
                  ⏳
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <h3 style={{ fontSize: '34px', fontWeight: 800, margin: 0, color: '#d97706' }}>
                  {pendientesCount}
                </h3>
                <span style={{ fontSize: '13px', color: '#b45309', fontWeight: 600 }}>en entrevista</span>
              </div>
              <p style={{ margin: '14px 0 0', paddingTop: '12px', borderTop: '1px solid #f1f5f9', fontSize: '12.5px', color: '#64748b' }}>
                Solicitudes de adopción en evaluación
              </p>
            </div>

            {/* Card 4: Adoptados con Éxito */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '24px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px rgba(0,0,0,0.03)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Adoptados
                </span>
                <span
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '12px',
                    backgroundColor: '#ede9fe',
                    color: '#7c3aed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                  }}
                >
                  🏡
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <h3 style={{ fontSize: '34px', fontWeight: 800, margin: 0, color: '#7c3aed' }}>
                  {adoptadosCount}
                </h3>
                <span style={{ fontSize: '13px', color: '#7c3aed', fontWeight: 700, backgroundColor: '#ede9fe', padding: '2px 8px', borderRadius: '50px' }}>
                  {adoptadosPercent}% tasa
                </span>
              </div>
              <p style={{ margin: '14px 0 0', paddingTop: '12px', borderTop: '1px solid #f1f5f9', fontSize: '12.5px', color: '#64748b' }}>
                Final feliz con familias definitivas
              </p>
            </div>

            {/* Card 5: Salud y Cuidados */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '24px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px rgba(0,0,0,0.03)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Salud Clínica
                </span>
                <span
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '12px',
                    backgroundColor: '#e0f2fe',
                    color: '#0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                  }}
                >
                  💉
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700 }}>
                  <span style={{ color: '#475569' }}>Vacunados:</span>
                  <span style={{ color: '#0284c7' }}>{stats?.animals.vaccinatedCount ?? totalCount} / {totalCount}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700 }}>
                  <span style={{ color: '#475569' }}>Esterilizados:</span>
                  <span style={{ color: '#059669' }}>{stats?.animals.sterilizedCount ?? totalCount} / {totalCount}</span>
                </div>
              </div>
              <p style={{ margin: '14px 0 0', paddingTop: '12px', borderTop: '1px solid #f1f5f9', fontSize: '12px', color: '#64748b' }}>
                Protocolo veterinario al 100%
              </p>
            </div>

          </div>
        </section>

        {/* 2. TOOLBAR: SEARCH, FILTERS & VIEW MODE */}
        <section
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: '20px 24px',
            border: '1px solid #e2e8f0',
            marginBottom: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            
            {/* Search input */}
            <div style={{ position: 'relative', minWidth: '280px', flex: '1 1 300px' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '16px' }}>
                🔍
              </span>
              <input
                type="text"
                placeholder="Buscar por nombre, raza, edad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 44px',
                  borderRadius: '50px',
                  border: '1.5px solid #e2e8f0',
                  outline: 'none',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  transition: 'all 0.2s',
                  backgroundColor: '#f8fafc',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#f97316')}
                onBlur={(e) => (e.currentTarget.style.borderColor = '#e2e8f0')}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Species Pills Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#64748b' }}>Especie:</span>
              {(['TODOS', 'Perro', 'Gato', 'Otro'] as const).map((spec) => (
                <button
                  key={spec}
                  onClick={() => setSpeciesFilter(spec)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '50px',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: 'none',
                    backgroundColor: speciesFilter === spec ? '#0f172a' : '#f1f5f9',
                    color: speciesFilter === spec ? '#ffffff' : '#475569',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {spec === 'TODOS' ? 'Todos' : spec === 'Perro' ? '🐶 Perros' : spec === 'Gato' ? '🐱 Gatos' : '🐰 Otros'}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#64748b' }}>Estado:</span>
              {(['TODOS', 'DISPONIBLE', 'PENDIENTE', 'ADOPTADO'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '50px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: 'none',
                    backgroundColor:
                      statusFilter === st
                        ? st === 'DISPONIBLE'
                          ? '#10b981'
                          : st === 'PENDIENTE'
                          ? '#f59e0b'
                          : st === 'ADOPTADO'
                          ? '#8b5cf6'
                          : '#0f172a'
                        : '#f1f5f9',
                    color: statusFilter === st ? '#ffffff' : '#475569',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {st === 'TODOS' ? 'Todos' : st === 'DISPONIBLE' ? 'Disponible' : st === 'PENDIENTE' ? 'Pendiente' : 'Adoptado'}
                </button>
              ))}
            </div>

            {/* View Mode Switcher */}
            <div style={{ display: 'flex', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '50px', gap: '4px' }}>
              <button
                onClick={() => setViewMode('table')}
                title="Vista en tabla detallada"
                style={{
                  padding: '7px 14px',
                  borderRadius: '50px',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: viewMode === 'table' ? '#ffffff' : 'transparent',
                  color: viewMode === 'table' ? '#0f172a' : '#64748b',
                  boxShadow: viewMode === 'table' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>📋</span>
                <span>Tabla</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                title="Vista en cuadrícula de tarjetas"
                style={{
                  padding: '7px 14px',
                  borderRadius: '50px',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: viewMode === 'grid' ? '#ffffff' : 'transparent',
                  color: viewMode === 'grid' ? '#0f172a' : '#64748b',
                  boxShadow: viewMode === 'grid' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>🔲</span>
                <span>Tarjetas</span>
              </button>
            </div>

          </div>

          {/* Results summary counter */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px', paddingTop: '12px', borderTop: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b' }}>
            <span>
              Mostrando <strong style={{ color: '#0f172a' }}>{filteredAnimales.length}</strong> de {totalCount} mascotas registradas
            </span>
            {(searchTerm || speciesFilter !== 'TODOS' || statusFilter !== 'TODOS') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSpeciesFilter('TODOS');
                  setStatusFilter('TODOS');
                }}
                style={{ background: 'none', border: 'none', color: '#ef4444', fontWeight: 700, fontSize: '12.5px', cursor: 'pointer', textDecoration: 'underline' }}
              >
                Restablecer filtros
              </button>
            )}
          </div>
        </section>

        {/* 3. ANIMAL LISTING (TABLE OR GRID) */}
        {isLoading ? (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '80px 24px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
            <p style={{ fontSize: '16px', color: '#64748b', fontWeight: 600 }}>Cargando inventario de animales...</p>
          </div>
        ) : filteredAnimales.length === 0 ? (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '80px 24px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '50px', marginBottom: '16px' }}>🐾</div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
              No se encontraron mascotas con estos criterios
            </h3>
            <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 24px' }}>
              Prueba cambiando la búsqueda o restableciendo los filtros seleccionados.
            </p>
            <button
              onClick={handleOpenCreateModal}
              style={{
                backgroundColor: '#f97316',
                color: '#ffffff',
                border: 'none',
                padding: '11px 26px',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              + Agregar nueva mascota
            </button>
          </div>
        ) : viewMode === 'table' ? (
          /* TABLE VIEW */
          <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(0,0,0,0.03)' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1.5px solid #e2e8f0' }}>
                    <th style={{ padding: '16px 20px', fontWeight: 800, color: '#475569', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Mascota</th>
                    <th style={{ padding: '16px 20px', fontWeight: 800, color: '#475569', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Especie & Raza</th>
                    <th style={{ padding: '16px 20px', fontWeight: 800, color: '#475569', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Sexo / Edad / Talla</th>
                    <th style={{ padding: '16px 20px', fontWeight: 800, color: '#475569', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Salud Clínica</th>
                    <th style={{ padding: '16px 20px', fontWeight: 800, color: '#475569', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Estado (BD)</th>
                    <th style={{ padding: '16px 20px', fontWeight: 800, color: '#475569', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.6px', textAlign: 'right' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAnimales.map((animal, idx) => (
                    <tr
                      key={animal.id}
                      style={{
                        borderBottom: idx === filteredAnimales.length - 1 ? 'none' : '1px solid #f1f5f9',
                        transition: 'background-color 0.15s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#fafaf9')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      {/* Pet Info & Photo */}
                      <td style={{ padding: '16px 20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                          <div
                            style={{
                              width: '54px',
                              height: '54px',
                              borderRadius: '14px',
                              overflow: 'hidden',
                              backgroundColor: '#fed7aa',
                              flexShrink: 0,
                              border: '1.5px solid #f1f5f9',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {animal.imageUrl ? (
                              <img src={animal.imageUrl} alt={animal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                              <span style={{ fontSize: '24px' }}>{animal.species.toLowerCase() === 'gato' ? '🐱' : '🐶'}</span>
                            )}
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <strong style={{ fontSize: '15px', color: '#0f172a' }}>{animal.name}</strong>
                              <Link
                                href={`/catalogo/${animal.id}`}
                                target="_blank"
                                title="Ver ficha pública"
                                style={{ color: '#ea580c', fontSize: '12px', textDecoration: 'none' }}
                              >
                                ↗
                              </Link>
                            </div>
                            <span style={{ fontSize: '12px', color: '#94a3b8' }}>ID: {animal.id.substring(0, 10)}</span>
                          </div>
                        </div>
                      </td>

                      {/* Species & Breed */}
                      <td style={{ padding: '16px 20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span
                            style={{
                              alignSelf: 'flex-start',
                              padding: '2px 10px',
                              borderRadius: '50px',
                              fontSize: '11.5px',
                              fontWeight: 800,
                              backgroundColor: animal.species.toLowerCase() === 'gato' ? '#fdf4ff' : '#fff7ed',
                              color: animal.species.toLowerCase() === 'gato' ? '#a21caf' : '#c2410c',
                            }}
                          >
                            {animal.species}
                          </span>
                          <span style={{ fontSize: '13px', color: '#475569' }}>{animal.breed || 'Mestizo'}</span>
                        </div>
                      </td>

                      {/* Sex, Age, Size */}
                      <td style={{ padding: '16px 20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '13.5px', color: '#0f172a', fontWeight: 600 }}>
                            {animal.sex || 'Macho'} • {animal.age || 'Edad no reg.'}
                          </span>
                          <span style={{ fontSize: '12px', color: '#64748b' }}>Talla: {animal.size || 'Mediano'}</span>
                        </div>
                      </td>

                      {/* Clinic Health Badges */}
                      <td style={{ padding: '16px 20px' }}>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 700,
                              padding: '3px 8px',
                              borderRadius: '6px',
                              backgroundColor: animal.isVaccinated !== false ? '#ecfdf5' : '#fef2f2',
                              color: animal.isVaccinated !== false ? '#059669' : '#dc2626',
                            }}
                          >
                            💉 {animal.isVaccinated !== false ? 'Vacunado' : 'Sin vacuna'}
                          </span>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 700,
                              padding: '3px 8px',
                              borderRadius: '6px',
                              backgroundColor: animal.isSterilized !== false ? '#eff6ff' : '#fef2f2',
                              color: animal.isSterilized !== false ? '#2563eb' : '#dc2626',
                            }}
                          >
                            ✂️ {animal.isSterilized !== false ? 'Esterilizado' : 'Pendiente'}
                          </span>
                        </div>
                      </td>

                      {/* Dynamic Status Dropdown */}
                      <td style={{ padding: '16px 20px' }}>
                        <select
                          value={animal.status}
                          onChange={(e) => handleStatusChange(animal.id, e.target.value)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '50px',
                            fontSize: '12.5px',
                            fontWeight: 800,
                            cursor: 'pointer',
                            outline: 'none',
                            border: '1.5px solid transparent',
                            backgroundColor:
                              animal.status === 'DISPONIBLE'
                                ? '#dcfce7'
                                : animal.status === 'PENDIENTE'
                                ? '#fef3c7'
                                : '#ede9fe',
                            color:
                              animal.status === 'DISPONIBLE'
                                ? '#15803d'
                                : animal.status === 'PENDIENTE'
                                ? '#b45309'
                                : '#6d28d9',
                          }}
                        >
                          <option value="DISPONIBLE">Disponible</option>
                          <option value="PENDIENTE">Pendiente</option>
                          <option value="ADOPTADO">Adoptado</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <button
                            onClick={() => handleOpenEditModal(animal)}
                            title="Editar datos de la mascota"
                            style={{
                              padding: '7px 12px',
                              borderRadius: '8px',
                              border: '1px solid #e2e8f0',
                              backgroundColor: '#ffffff',
                              color: '#334155',
                              fontWeight: 700,
                              fontSize: '12.5px',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                            }}
                          >
                            <span>Editar</span>
                          </button>

                          <button
                            onClick={() => setAnimalToDelete(animal)}
                            title="Eliminar mascota de la base de datos"
                            style={{
                              padding: '7px 12px',
                              borderRadius: '8px',
                              border: '1px solid #fee2e2',
                              backgroundColor: '#fff5f5',
                              color: '#ef4444',
                              fontWeight: 700,
                              fontSize: '12.5px',
                              cursor: 'pointer',
                            }}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* GRID VIEW */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '24px' }}>
            {filteredAnimales.map((animal) => (
              <div
                key={animal.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s, box-shadow 0.2s',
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
                {/* Photo & Overlays */}
                <div style={{ height: '200px', position: 'relative', backgroundColor: '#fed7aa', overflow: 'hidden' }}>
                  {animal.imageUrl ? (
                    <img src={animal.imageUrl} alt={animal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px' }}>
                      {animal.species.toLowerCase() === 'gato' ? '🐱' : '🐶'}
                    </div>
                  )}

                  {/* Species tag */}
                  <span
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(255,255,255,0.92)',
                      backdropFilter: 'blur(4px)',
                      color: '#0f172a',
                      padding: '4px 12px',
                      borderRadius: '50px',
                      fontSize: '12px',
                      fontWeight: 800,
                    }}
                  >
                    {animal.species}
                  </span>

                  {/* Status Dropdown Pill */}
                  <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                    <select
                      value={animal.status}
                      onChange={(e) => handleStatusChange(animal.id, e.target.value)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '50px',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        border: 'none',
                        cursor: 'pointer',
                        backgroundColor:
                          animal.status === 'DISPONIBLE'
                            ? '#dcfce7'
                            : animal.status === 'PENDIENTE'
                            ? '#fef3c7'
                            : '#ede9fe',
                        color:
                          animal.status === 'DISPONIBLE'
                            ? '#15803d'
                            : animal.status === 'PENDIENTE'
                            ? '#b45309'
                            : '#6d28d9',
                      }}
                    >
                      <option value="DISPONIBLE">Disponible</option>
                      <option value="PENDIENTE">Pendiente</option>
                      <option value="ADOPTADO">Adoptado</option>
                    </select>
                  </div>
                </div>

                {/* Card Content */}
                <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <h4 style={{ fontSize: '19px', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                        {animal.name}
                      </h4>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>{animal.sex || 'Macho'}</span>
                    </div>

                    <p style={{ margin: '0 0 14px', fontSize: '13px', color: '#64748b' }}>
                      {animal.breed || 'Mestizo'} • {animal.age || 'Edad no reg.'}
                    </p>

                    <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '6px', backgroundColor: '#ecfdf5', color: '#059669' }}>
                        💉 Vacunado
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '6px', backgroundColor: '#eff6ff', color: '#2563eb' }}>
                        ✂️ Esterilizado
                      </span>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div style={{ display: 'flex', gap: '8px', paddingTop: '14px', borderTop: '1px solid #f1f5f9' }}>
                    <button
                      onClick={() => handleOpenEditModal(animal)}
                      style={{
                        flex: 1,
                        padding: '9px',
                        borderRadius: '10px',
                        border: '1px solid #e2e8f0',
                        backgroundColor: '#f8fafc',
                        color: '#334155',
                        fontWeight: 700,
                        fontSize: '13px',
                        cursor: 'pointer',
                      }}
                    >
                      Editar
                    </button>
                    <Link
                      href={`/catalogo/${animal.id}`}
                      target="_blank"
                      style={{
                        padding: '9px 14px',
                        borderRadius: '10px',
                        border: '1px solid #fed7aa',
                        backgroundColor: '#fff7ed',
                        color: '#ea580c',
                        fontWeight: 700,
                        fontSize: '13px',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      Ver ficha
                    </Link>
                    <button
                      onClick={() => setAnimalToDelete(animal)}
                      style={{
                        padding: '9px 14px',
                        borderRadius: '10px',
                        border: '1px solid #fee2e2',
                        backgroundColor: '#fef2f2',
                        color: '#ef4444',
                        fontWeight: 700,
                        fontSize: '13px',
                        cursor: 'pointer',
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </main>

      {/* 4. MODAL: AGREGAR O EDITAR MASCOTA (CONECTADO A POSTGRESQL) */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflowY: 'auto',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
              border: '1px solid #e2e8f0',
              animation: 'scaleIn 0.25s ease-out',
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: '24px 28px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                  {editingAnimal ? `Editar datos de ${editingAnimal.name}` : 'Registrar Nueva Mascota'}
                </h3>
                <span style={{ fontSize: '13px', color: '#64748b' }}>
                  Los datos se sincronizan directamente con la base de datos de PostgreSQL
                </span>
              </div>
              <button
                onClick={closeModal}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '22px',
                  cursor: 'pointer',
                  padding: '4px 8px',
                }}
              >
                ✕
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleFormSubmit} style={{ padding: '24px 28px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px', marginBottom: '20px' }}>
                
                {/* Nombre */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Nombre del animal *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Max, Luna, Toby..."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                    }}
                  />
                </div>

                {/* Especie */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Especie *
                  </label>
                  <select
                    value={formData.species}
                    onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <option value="Perro">Perro</option>
                    <option value="Gato">Gato</option>
                    <option value="Conejo">Conejo</option>
                    <option value="Ave">Ave</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>

                {/* Raza */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Raza
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Mestizo / Labrador"
                    value={formData.breed}
                    onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                    }}
                  />
                </div>

                {/* Edad */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Edad aproximada
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: 2 años, 8 meses..."
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                    }}
                  />
                </div>

                {/* Sexo */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Sexo
                  </label>
                  <select
                    value={formData.sex}
                    onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <option value="Macho">Macho</option>
                    <option value="Hembra">Hembra</option>
                  </select>
                </div>

                {/* Tamaño */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Tamaño
                  </label>
                  <select
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <option value="Pequeño">Pequeño</option>
                    <option value="Mediano">Mediano</option>
                    <option value="Grande">Grande</option>
                  </select>
                </div>

                {/* Estado en BD */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    Estado de Adopción
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      outline: 'none',
                      fontSize: '14px',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <option value="DISPONIBLE">Disponible</option>
                    <option value="PENDIENTE">Pendiente</option>
                    <option value="ADOPTADO">Adoptado</option>
                  </select>
                </div>

              </div>

              {/* Checkboxes de Salud */}
              <div style={{ display: 'flex', gap: '24px', marginBottom: '20px', padding: '14px 18px', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13.5px', fontWeight: 700, color: '#334155' }}>
                  <input
                    type="checkbox"
                    checked={formData.isVaccinated}
                    onChange={(e) => setFormData({ ...formData, isVaccinated: e.target.checked })}
                    style={{ width: '18px', height: '18px', accentColor: '#f97316' }}
                  />
                  <span>Cuenta con vacunas al día</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13.5px', fontWeight: 700, color: '#334155' }}>
                  <input
                    type="checkbox"
                    checked={formData.isSterilized}
                    onChange={(e) => setFormData({ ...formData, isSterilized: e.target.checked })}
                    style={{ width: '18px', height: '18px', accentColor: '#f97316' }}
                  />
                  <span>Esterilizado / Castrado</span>
                </label>
              </div>

              {/* Descripción */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Historia y Descripción del Peludito
                </label>
                <textarea
                  rows={3}
                  placeholder="Cuenta sobre su personalidad, rescate, compatibilidad con niños u otros animales..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1.5px solid #cbd5e1',
                    outline: 'none',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              {/* Foto Principal con Live Preview */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Foto principal de la mascota
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  {imageBase64 ? (
                    <div style={{ position: 'relative', width: '90px', height: '90px', borderRadius: '16px', overflow: 'hidden', border: '2px solid #fdba74' }}>
                      <img src={imageBase64} alt="Previsualización" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button
                        type="button"
                        onClick={() => setImageBase64(null)}
                        style={{
                          position: 'absolute',
                          top: '4px',
                          right: '4px',
                          background: 'rgba(0,0,0,0.6)',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '50%',
                          width: '20px',
                          height: '20px',
                          cursor: 'pointer',
                          fontSize: '11px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ) : null}

                  <div style={{ flex: 1 }}>
                    <input
                      type="file"
                      ref={mainFileInputRef}
                      accept="image/*"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                    <button
                      type="button"
                      onClick={() => mainFileInputRef.current?.click()}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '12px',
                        border: '1.5px dashed #cbd5e1',
                        backgroundColor: '#f8fafc',
                        color: '#475569',
                        fontWeight: 700,
                        fontSize: '13px',
                        cursor: 'pointer',
                        width: '100%',
                        textAlign: 'center',
                      }}
                    >
                      {imageBase64 ? 'Cambiar foto seleccionada' : 'Seleccionar foto desde tu computadora'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Fotos de Galería adicionales */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Fotos adicionales para la galería (Opcional)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { state: galeria1, setter: setGaleria1, id: 'g1' },
                    { state: galeria2, setter: setGaleria2, id: 'g2' },
                    { state: galeria3, setter: setGaleria3, id: 'g3' },
                  ].map((item, idx) => (
                    <div
                      key={item.id}
                      style={{
                        border: '1px dashed #cbd5e1',
                        borderRadius: '12px',
                        padding: '10px',
                        textAlign: 'center',
                        backgroundColor: '#f8fafc',
                        position: 'relative',
                      }}
                    >
                      {item.state ? (
                        <div style={{ height: '70px', position: 'relative' }}>
                          <img src={item.state} alt={`Gal ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                          <button
                            type="button"
                            onClick={() => item.setter(null)}
                            style={{
                              position: 'absolute',
                              top: '2px',
                              right: '2px',
                              background: '#ef4444',
                              color: '#fff',
                              border: 'none',
                              borderRadius: '50%',
                              width: '18px',
                              height: '18px',
                              cursor: 'pointer',
                              fontSize: '10px',
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <label style={{ display: 'block', cursor: 'pointer', padding: '16px 4px' }}>
                          <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 700 }}>+ Galería {idx + 1}</span>
                          <input type="file" accept="image/*" onChange={handleGalleryChange(item.setter)} style={{ display: 'none' }} />
                        </label>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
                <button
                  type="button"
                  onClick={closeModal}
                  style={{
                    padding: '11px 22px',
                    borderRadius: '50px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#ffffff',
                    color: '#64748b',
                    fontWeight: 700,
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: '11px 28px',
                    borderRadius: '50px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '14px',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 14px rgba(249, 115, 22, 0.35)',
                  }}
                >
                  {isSubmitting ? 'Guardando cambios...' : editingAnimal ? 'Guardar cambios' : 'Guardar mascota'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* 5. CUSTOM MODAL: CONFIRMAR ELIMINACIÓN */}
      {animalToDelete && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setAnimalToDelete(null);
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '440px',
              width: '100%',
              padding: '32px 28px',
              textAlign: 'center',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
              border: '1px solid #fee2e2',
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: '#fee2e2',
                color: '#dc2626',
                fontSize: '28px',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 18px',
              }}
            >
              !
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>
              ¿Eliminar a {animalToDelete.name}?
            </h3>
            <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 24px', lineHeight: 1.5 }}>
              Esta acción eliminará permanentemente los datos de la mascota de la base de datos PostgreSQL. Esta acción no se puede deshacer.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={() => setAnimalToDelete(null)}
                style={{
                  padding: '11px 22px',
                  borderRadius: '50px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  color: '#64748b',
                  fontWeight: 700,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                }}
              >
                Cancelar
              </button>
              <button
                onClick={confirmDeleteAnimal}
                style={{
                  padding: '11px 24px',
                  borderRadius: '50px',
                  border: 'none',
                  backgroundColor: '#ef4444',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)',
                }}
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
