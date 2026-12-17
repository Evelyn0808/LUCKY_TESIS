-- ====================================================================
-- SCRIPT DE BASE DE DATOS POSTGRESQL - FUNDACIÓN LUCKY BIENESTAR ANIMAL
-- ====================================================================
-- Este script:
-- 1. Elimina tablas y tipos existentes para empezar completamente limpio.
-- 2. Crea las extensiones y tipos enumerados (ENUM).
-- 3. Crea todas las tablas bien estructuradas y con llaves foráneas.
-- 4. Inserta datos iniciales: Admin (admin@fundacionlucky.org / lucky123),
--    datos del refugio y animales de muestra para el catálogo.
-- ====================================================================

-- 1. ELIMINAR TABLAS SI EXISTEN (EN ORDEN DE DEPENDENCIAS)
DROP TABLE IF EXISTS "ContactMessage" CASCADE;
DROP TABLE IF EXISTS "Donation" CASCADE;
DROP TABLE IF EXISTS "Sponsorship" CASCADE;
DROP TABLE IF EXISTS "AdoptionApplication" CASCADE;
DROP TABLE IF EXISTS "Animal" CASCADE;
DROP TABLE IF EXISTS "ShelterConfiguration" CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;

-- ELIMINAR ENUMS SI EXISTEN
DROP TYPE IF EXISTS "Role" CASCADE;
DROP TYPE IF EXISTS "AnimalStatus" CASCADE;
DROP TYPE IF EXISTS "AdoptionStatus" CASCADE;

-- 2. HABILITAR EXTENSIÓN PARA GENERAR UUID AUTOMÁTICOS
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 3. CREAR TIPOS ENUMERADOS
CREATE TYPE "Role" AS ENUM ('ADMIN', 'SERVICIOS', 'USUARIO');
CREATE TYPE "AnimalStatus" AS ENUM ('DISPONIBLE', 'PENDIENTE', 'ADOPTADO');
CREATE TYPE "AdoptionStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- ====================================================================
-- 4. CREACIÓN DE TABLAS
-- ====================================================================

-- TABLA: USUARIOS
CREATE TABLE "User" (
    "id" VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "email" VARCHAR(255) UNIQUE NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "phone" VARCHAR(50),
    "role" "Role" NOT NULL DEFAULT 'USUARIO',
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- TABLA: ANIMALES (CATÁLOGO Y GESTIÓN)
CREATE TABLE "Animal" (
    "id" VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "name" VARCHAR(100) NOT NULL,
    "species" VARCHAR(50) NOT NULL,
    "breed" VARCHAR(100),
    "age" VARCHAR(50),
    "sex" VARCHAR(20) DEFAULT 'Macho',
    "size" VARCHAR(20) DEFAULT 'Mediano',
    "description" TEXT,
    "imageUrl" TEXT,
    "galleryUrls" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" "AnimalStatus" NOT NULL DEFAULT 'DISPONIBLE',
    "isVaccinated" BOOLEAN NOT NULL DEFAULT true,
    "isSterilized" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- TABLA: SOLICITUDES DE ADOPCIÓN
CREATE TABLE "AdoptionApplication" (
    "id" VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "userId" VARCHAR(64) NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "animalId" VARCHAR(64) NOT NULL REFERENCES "Animal"("id") ON DELETE CASCADE,
    "status" "AdoptionStatus" NOT NULL DEFAULT 'PENDING',
    "notes" TEXT,
    "housingType" VARCHAR(50),
    "hasYard" BOOLEAN DEFAULT false,
    "hasOtherPets" BOOLEAN DEFAULT false,
    "familyAgrees" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- TABLA: APADRINAMIENTOS
CREATE TABLE "Sponsorship" (
    "id" VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "userId" VARCHAR(64) REFERENCES "User"("id") ON DELETE SET NULL,
    "animalId" VARCHAR(64) NOT NULL REFERENCES "Animal"("id") ON DELETE CASCADE,
    "sponsorName" VARCHAR(255) NOT NULL,
    "sponsorEmail" VARCHAR(255) NOT NULL,
    "monthlyAmount" NUMERIC(10, 2) NOT NULL DEFAULT 25.00,
    "status" VARCHAR(50) NOT NULL DEFAULT 'ACTIVO',
    "startDate" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- TABLA: DONACIONES
CREATE TABLE "Donation" (
    "id" VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "donorName" VARCHAR(255) NOT NULL,
    "donorEmail" VARCHAR(255) NOT NULL,
    "amount" NUMERIC(10, 2) NOT NULL,
    "paymentMethod" VARCHAR(100) NOT NULL,
    "transactionRef" VARCHAR(255),
    "status" VARCHAR(50) NOT NULL DEFAULT 'COMPLETADO',
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- TABLA: MENSAJES DE CONTACTO
CREATE TABLE "ContactMessage" (
    "id" VARCHAR(64) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "subject" VARCHAR(255),
    "message" TEXT NOT NULL,
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- TABLA: CONFIGURACIÓN GLOBAL DEL REFUGIO
CREATE TABLE "ShelterConfiguration" (
    "id" VARCHAR(64) PRIMARY KEY DEFAULT 'global',
    "address" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "phone" VARCHAR(50) NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ====================================================================
-- 5. INSERCIÓN DE DATOS INICIALES (SEED DATA)
-- ====================================================================

-- USUARIO ADMINISTRADOR (Contraseña: lucky123)
-- Hash bcrypt verificado: $2b$10$vBK28ocILXKjfOjkn.8YYevv9i04hzBYmoznckdDdmEQerFcgyXFm
INSERT INTO "User" ("id", "email", "password", "name", "phone", "role") VALUES
('admin-root-001', 'admin@fundacionlucky.org', '$2b$10$vBK28ocILXKjfOjkn.8YYevv9i04hzBYmoznckdDdmEQerFcgyXFm', 'Administrador Lucky', '+593991234567', 'ADMIN'),
('user-test-002', 'usuario@gmail.com', '$2b$10$vBK28ocILXKjfOjkn.8YYevv9i04hzBYmoznckdDdmEQerFcgyXFm', 'Evelyn Visitante', '+593987654321', 'USUARIO');

-- CONFIGURACIÓN DEL REFUGIO
INSERT INTO "ShelterConfiguration" ("id", "address", "email", "phone") VALUES
('global', 'Av. de las Mascotas 456, Quito, Ecuador', 'contacto@fundacionlucky.org', '+593 98 765 4321');

-- MASCOTAS EN ADOPCIÓN PARA EL CATÁLOGO
INSERT INTO "Animal" ("id", "name", "species", "breed", "age", "sex", "size", "description", "imageUrl", "status", "galleryUrls") VALUES
('anim-001', 'Max', 'Perro', 'Mestizo / Labrador', '2 años', 'Macho', 'Mediano', 'Max es juguetón, sociable y le encanta pasear por los parques. Ideal para familias con niños.', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600', 'DISPONIBLE', ARRAY['https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400', 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&q=80&w=400']),
('anim-002', 'Luna', 'Gato', 'Común Europeo', '1 año', 'Hembra', 'Pequeño', 'Luna es tranquila, cariñosa y le gusta tomar siestas junto a la ventana. Muy limpia y educada.', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600', 'DISPONIBLE', ARRAY['https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=400']),
('anim-003', 'Rocky', 'Perro', 'Pastor Mestizo', '3 años', 'Macho', 'Grande', 'Protector, obediente y muy noble. Está listo para ser tu mejor compañero de aventuras y caminatas.', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=600', 'DISPONIBLE', ARRAY['https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400']),
('anim-004', 'Mia', 'Gato', 'Siamés mestizo', '8 meses', 'Hembra', 'Pequeño', 'Mia es curiosa y juguetona. Se lleva excelente con otros gatitos y personas cariñosas.', 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=600', 'DISPONIBLE', ARRAY['https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&q=80&w=400']),
('anim-005', 'Toby', 'Perro', 'Golden Retriever mix', '1 año y medio', 'Macho', 'Mediano', 'Super alegre, rescatado de la calle, ahora completamente sano y listo para entregar amor incondicional.', 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=600', 'DISPONIBLE', ARRAY['https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=400']),
('anim-006', 'Pelusa', 'Gato', 'Angora mestizo', '2 años', 'Hembra', 'Pequeño', 'Pelusa tiene un pelaje suave y esponjoso. Le encanta que la acaricien y es sumamente dócil.', 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600', 'DISPONIBLE', ARRAY['https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&q=80&w=400']);

-- SOLICITUD DE PRUEBA
INSERT INTO "AdoptionApplication" ("id", "userId", "animalId", "status", "notes", "housingType", "hasYard", "familyAgrees") VALUES
('app-001', 'user-test-002', 'anim-001', 'APPROVED', 'Familia con experiencia previa en perritos. Casa propia con patio cerrado.', 'Casa', true, true);

-- APADRINAMIENTO DE PRUEBA
INSERT INTO "Sponsorship" ("id", "userId", "animalId", "sponsorName", "sponsorEmail", "monthlyAmount", "status") VALUES
('spons-001', 'user-test-002', 'anim-003', 'Evelyn Padrina', 'usuario@gmail.com', 25.00, 'ACTIVO');

-- DONACIÓN DE PRUEBA
INSERT INTO "Donation" ("id", "donorName", "donorEmail", "amount", "paymentMethod", "transactionRef", "status") VALUES
('don-001', 'Carlos Mendoza', 'carlos@example.com', 50.00, 'Transferencia Bancaria', 'TRANSF-98234', 'COMPLETADO');

