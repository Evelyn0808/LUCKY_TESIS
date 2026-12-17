# LUCKY_TESIS

Aplicación web de gestión, adopción, apadrinamiento y donaciones para **Fundación Lucky Bienestar Animal**.

## Tecnologías principales
- **Next.js** (App Router) + **React** + **TypeScript**
- **PostgreSQL** + **Prisma ORM**
- **Nodemailer** (verificación de correo con código OTP)

## Configuración inicial
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Configurar las variables de entorno en `.env` (`DATABASE_URL`, `SMTP_USER`, `SMTP_PASS`, etc.).
3. Sincronizar la base de datos:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
