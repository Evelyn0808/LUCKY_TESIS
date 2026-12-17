import './globals.css';
import { ReactNode } from 'react';
import BackgroundComponent from '../components/ui/background-components';
import ChatBot from '../components/ChatBot';

export const metadata = {
  title: 'Fundación Lucky - Bienestar Animal',
  description: 'Plataforma de rescate y adopción de animales.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        <BackgroundComponent>
          {children}
        </BackgroundComponent>
        <ChatBot />
      </body>
    </html>
  );
}
