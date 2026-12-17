import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, subject, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Nombre, correo y mensaje son obligatorios' }, { status: 400 });
    }

    const savedMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject: subject || 'Consulta General',
        message,
      }
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Mensaje enviado y guardado exitosamente', 
      contactId: savedMessage.id 
    }, { status: 201 });
  } catch (error) {
    console.error('Error guardando mensaje de contacto:', error);
    return NextResponse.json({ error: 'Error interno del servidor al procesar el mensaje' }, { status: 500 });
  }
}

