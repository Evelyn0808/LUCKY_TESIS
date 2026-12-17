"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

interface Animal {
  id: string;
  name: string;
  species: string;
  breed: string | null;
  age: string | null;
  description: string | null;
  imageUrl: string | null;
  status: string;
}

export default function Catalog() {
  const [animales, setAnimales] = useState<Animal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    fetchAnimals();
  }, []);

  const fetchAnimals = async () => {
    try {
      const res = await fetch('/api/animales');
      if (res.ok) {
        const data = await res.json();
        setAnimales(data);
      }
    } catch (error) {
      console.error("Error fetching animals:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAnimals = animales.filter((animal) => {
    const matchSearch =
      animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (animal.breed && animal.breed.toLowerCase().includes(searchTerm.toLowerCase())) ||
      animal.species.toLowerCase().includes(searchTerm.toLowerCase());

    const speciesLower = animal.species.toLowerCase();
    const ageLower = (animal.age || '').toLowerCase();

    let matchCategory = true;
    if (selectedCategory === 'Perros') {
      matchCategory = speciesLower === 'perro';
    } else if (selectedCategory === 'Gatos') {
      matchCategory = speciesLower === 'gato';
    } else if (selectedCategory === 'Cachorros') {
      matchCategory = ageLower.includes('mes') || ageLower.includes('cachorro') || ageLower.includes('8 meses');
    } else if (selectedCategory === 'Otros') {
      matchCategory = speciesLower !== 'perro' && speciesLower !== 'gato';
    }

    return matchSearch && matchCategory;
  });

  return (
    <>
      <Navbar />
      <main className="catalog-page" style={{ minHeight: '85vh', backgroundColor: '#f8fafc', paddingBottom: '80px' }}>
        
        {/* Titles */}
        <section className="catalog-header" style={{ padding: '48px 20px 24px', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
          <span style={{ backgroundColor: '#fff7ed', color: '#ea580c', padding: '6px 16px', borderRadius: '50px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', display: 'inline-block', marginBottom: '12px', border: '1px solid #fed7aa' }}>
            Adopta con el corazón
          </span>
          <h1 className="page-title" style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>
            Nuestros Animales en Adopción
          </h1>
          <p className="page-subtitle" style={{ fontSize: '16px', color: '#64748b', margin: 0 }}>
            Cada perrito y gatito ha sido rescatado, rehabilitado y está listo para llenar tu hogar de alegría.
          </p>
        </section>

        {/* Filter and Search Bar */}
        <section style={{ maxWidth: '1200px', margin: '0 auto 36px', padding: '0 20px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '18px 24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.02)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            
            {/* Category Pills */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['Todos', 'Perros', 'Gatos', 'Cachorros', 'Otros'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '50px',
                    border: 'none',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: selectedCategory === cat ? '#0f172a' : '#f1f5f9',
                    color: selectedCategory === cat ? '#ffffff' : '#475569',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {cat === 'Perros' ? '🐶 Perros' : cat === 'Gatos' ? '🐱 Gatos' : cat}
                </button>
              ))}
            </div>

            {/* Instant Search input */}
            <div style={{ position: 'relative', minWidth: '260px', flex: '1 1 280px' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '15px' }}>
                🔍
              </span>
              <input
                type="text"
                placeholder="Buscar por nombre, raza..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px 10px 42px',
                  borderRadius: '50px',
                  border: '1.5px solid #e2e8f0',
                  outline: 'none',
                  fontSize: '13.5px',
                  fontFamily: 'inherit',
                  backgroundColor: '#f8fafc'
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                >
                  ✕
                </button>
              )}
            </div>

          </div>

          <div style={{ marginTop: '12px', fontSize: '13px', color: '#64748b', display: 'flex', justifyContent: 'space-between', padding: '0 8px' }}>
            <span>Mostrando <strong style={{ color: '#0f172a' }}>{filteredAnimals.length}</strong> peluditos disponibles</span>
            {(selectedCategory !== 'Todos' || searchTerm) && (
              <button
                onClick={() => { setSelectedCategory('Todos'); setSearchTerm(''); }}
                style={{ background: 'none', border: 'none', color: '#ea580c', cursor: 'pointer', fontWeight: 700, textDecoration: 'underline' }}
              >
                Restablecer búsqueda
              </button>
            )}
          </div>
        </section>

        {/* Animal Grid */}
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          {isLoading ? (
            <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '80px 20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: '16px', color: '#64748b', fontWeight: 600 }}>Cargando catálogo de adopción desde la base de datos...</p>
            </div>
          ) : filteredAnimals.length === 0 ? (
            <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', padding: '80px 20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '48px', marginBottom: '14px' }}>🐾</div>
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
                No se encontraron peluditos con esos criterios
              </h3>
              <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 20px' }}>
                Intenta buscando con otro término o limpia los filtros para ver todos los animales.
              </p>
              <button
                onClick={() => { setSelectedCategory('Todos'); setSearchTerm(''); }}
                style={{
                  padding: '10px 24px',
                  borderRadius: '50px',
                  border: 'none',
                  backgroundColor: '#f97316',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Ver todos los animales
              </button>
            </div>
          ) : (
            <div className="catalog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '26px' }}>
              {filteredAnimals.map((animal) => (
                <Link key={animal.id} href={`/catalogo/${animal.id}`} className="catalog-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="img-wrapper" style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                    <img 
                      src={animal.imageUrl || 'https://via.placeholder.com/400'} 
                      alt={animal.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {animal.status === 'ADOPTADO' && (
                      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ transform: 'rotate(-15deg)', background: '#22c55e', color: 'white', padding: '8px 16px', borderRadius: '24px', fontSize: '18px', fontWeight: '900', boxShadow: '0 4px 15px rgba(0,0,0,0.3)', border: '2px solid white' }}>
                          🎉 ¡Felizmente Adoptado!
                        </span>
                      </div>
                    )}
                    {animal.status === 'PENDIENTE' && (
                      <span style={{ position: 'absolute', top: '12px', right: '12px', background: '#fef08a', color: '#854d0e', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                        ⏳ En proceso de adopción
                      </span>
                    )}
                    <span className="badge-tag" style={{ position: 'absolute', bottom: '12px', left: '12px', background: '#ea580c', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>
                      📍 Quito Centro
                    </span>
                  </div>

                  <div className="catalog-info" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '800' }}>{animal.name}</h3>
                      <span style={{ fontSize: '12px', background: '#fff7ed', color: '#ea580c', padding: '4px 8px', borderRadius: '8px', fontWeight: 'bold' }}>
                        {animal.age || '1 año'}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>
                      {animal.breed || 'Sin raza'} • {animal.species}
                    </p>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
                      <span style={{ fontSize: '12px', color: '#059669', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        🛡️ Salud Al Día
                      </span>
                      <div className="btn-conocer-mas" style={{ display: 'inline-block', textAlign: 'center', pointerEvents: 'none' }}>
                        Conocer más 🐾
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

      </main>
      <Footer />
    </>
  );
}
