'use client';

import { useEffect } from 'react';

interface PetTrackProps {
  id: string;
  name: string;
  species: string;
  breed: string | null;
  age: string | null;
  imageUrl: string | null;
}

export default function TrackPetView({ id, name, species, breed, age, imageUrl }: PetTrackProps) {
  useEffect(() => {
    try {
      const existing = localStorage.getItem('lucky_visited_pets');
      let list: any[] = existing ? JSON.parse(existing) : [];

      // Filter out if already in list to move to top
      list = list.filter((p) => p.id !== id);

      // Prepend current pet
      list.unshift({
        id,
        name,
        species,
        breed: breed || 'Mestizo',
        age: age || 'Edad no especificada',
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400',
        visitedAt: new Date().toLocaleDateString('es-EC', { day: '2-digit', month: 'short' }),
      });

      // Keep only last 8 visited pets
      list = list.slice(0, 8);

      localStorage.setItem('lucky_visited_pets', JSON.stringify(list));
    } catch (e) {
      console.warn('Could not save visited pet:', e);
    }
  }, [id, name, species, breed, age, imageUrl]);

  return null;
}

