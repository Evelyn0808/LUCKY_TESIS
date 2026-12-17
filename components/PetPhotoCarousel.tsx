'use client';

import React, { useState } from 'react';

interface PetPhotoCarouselProps {
  mainImage: string | null;
  galleryUrls?: string[];
  petName: string;
  species?: string;
}

export default function PetPhotoCarousel({
  mainImage,
  galleryUrls = [],
  petName,
}: PetPhotoCarouselProps) {
  // Only photos of THIS specific pet
  const candidatePhotos = [mainImage, ...(galleryUrls || [])].filter(
    (url): url is string => Boolean(url && typeof url === 'string' && url.trim().length > 0)
  );

  // Remove duplicate URLs if any
  const allPhotos = Array.from(new Set(candidatePhotos));

  const [currentIndex, setCurrentIndex] = useState(0);

  // Fallback placeholder only if pet has no photo uploaded at all
  if (allPhotos.length === 0) {
    return (
      <div
        style={{
          width: '100%',
          height: '420px',
          borderRadius: '24px',
          backgroundColor: '#f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#64748b',
          fontSize: '15px',
          fontWeight: 600,
          border: '1px solid #e2e8f0',
        }}
      >
        Foto de {petName} en proceso de carga
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? allPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === allPhotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      
      {/* 1. Main Display Photo Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '420px',
          borderRadius: '24px',
          overflow: 'hidden',
          backgroundColor: '#0f172a',
          boxShadow: '0 12px 36px rgba(0,0,0,0.08)',
        }}
      >
        <img
          src={allPhotos[currentIndex]}
          alt={`${petName} - Foto ${currentIndex + 1}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.25s ease',
          }}
        />

        {/* Counter Badge if multiple photos */}
        {allPhotos.length > 1 && (
          <div
            style={{
              position: 'absolute',
              bottom: '16px',
              right: '16px',
              backgroundColor: 'rgba(15, 23, 42, 0.75)',
              backdropFilter: 'blur(8px)',
              color: '#ffffff',
              padding: '5px 12px',
              borderRadius: '50px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.5px',
            }}
          >
            {currentIndex + 1} / {allPhotos.length}
          </div>
        )}

        {/* Navigation Arrows (Only shown when multiple photos exist for this pet) */}
        {allPhotos.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              type="button"
              aria-label="Foto anterior"
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: '#1e293b',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 'bold',
                boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              &#10094;
            </button>

            <button
              onClick={handleNext}
              type="button"
              aria-label="Siguiente foto"
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: '#1e293b',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 'bold',
                boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              &#10095;
            </button>
          </>
        )}
      </div>

      {/* 2. Photo Carousel Thumbnails Below the Main Photo */}
      {allPhotos.length > 1 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            overflowX: 'auto',
            paddingBottom: '6px',
            scrollbarWidth: 'thin',
          }}
        >
          {allPhotos.map((photo, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                style={{
                  position: 'relative',
                  width: '90px',
                  height: '70px',
                  flexShrink: 0,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: isActive ? '3px solid #f97316' : '2px solid transparent',
                  padding: 0,
                  cursor: 'pointer',
                  backgroundColor: '#f1f5f9',
                  opacity: isActive ? 1 : 0.6,
                  transform: isActive ? 'scale(1.02)' : 'scale(1)',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 4px 12px rgba(249, 115, 22, 0.25)' : 'none',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.opacity = '0.9';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.opacity = '0.6';
                }}
              >
                <img
                  src={photo}
                  alt={`${petName} miniatura ${index + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </button>
            );
          })}
        </div>
      )}

    </div>
  );
}
