'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: { label: string; action: string }[];
  actionLink?: { url: string; label: string; isExternal?: boolean };
}

const INITIAL_OPTIONS = [
  { label: '📋 ¿Cómo es el formulario de adopción?', action: 'formulario' },
  { label: '🐾 Requisitos para adoptar', action: 'requisitos' },
  { label: '❤️ ¿Cómo funciona el apadrinamiento?', action: 'apadrinar' },
  { label: '💵 ¿Cuánto cuesta apadrinar?', action: 'costos_apadrinar' },
  { label: '🐶 Ver mascotas en adopción', action: 'catalogo' },
  { label: '💬 Hablar por WhatsApp', action: 'whatsapp' }
];

const ANSWERS: Record<string, { text: string; options?: { label: string; action: string }[]; actionLink?: { url: string; label: string; isExternal?: boolean } }> = {
  formulario: {
    text: `📋 **El Formulario de Adopción** es una herramienta sencilla para conocerte y asegurar el bienestar del peludito.\n\nContiene 4 secciones principales:\n1. **Datos de contacto:** Nombre, dirección y teléfono.\n2. **Tu hogar:** Tipo de vivienda (casa o departamento, propia o alquilada) y cerramientos seguros.\n3. **Familia y rutina:** Si todos en casa están de acuerdo y cuántas horas pasará solo.\n4. **Compromiso y presupuesto:** Capacidad para cubrir su alimentación y visitas al veterinario.\n\n⏱️ La revisión toma entre **24 y 48 horas laborables**. ¡Puedes solicitar el formulario directamente eligiendo a tu mascota en el catálogo!`,
    actionLink: { url: '/catalogo', label: '🐾 Ir al Catálogo a elegir mascota' },
    options: [
      { label: '🐾 ¿Cuáles son los requisitos de adopción?', action: 'requisitos' },
      { label: '❤️ ¿Y si prefiero apadrinar?', action: 'apadrinar' },
      { label: '💬 Contactar por WhatsApp', action: 'whatsapp' }
    ]
  },
  requisitos: {
    text: `🐾 **Requisitos para Adoptar en Fundación Lucky:**\n\n• **Edad:** Ser mayor de 21 años (o contar con el aval y firma de un adulto responsable).\n• **Espacio Seguro:** Cerramientos altos para perros (que eviten escapes a la calle) o mallas de protección en ventanas/balcones para gatos.\n• **Aceptación Familiar:** Que todos los convivientes del hogar estén de acuerdo con la llegada de la mascota.\n• **Compromiso de Vida:** Garantizar vacunas, desparasitaciones, esterilización y buena alimentación.\n• **Firma de Acta:** Firma del contrato formal de adopción y permitir un seguimiento periódico con fotos.`,
    actionLink: { url: '/catalogo', label: '👀 Ver animales disponibles' },
    options: [
      { label: '📋 ¿Cómo es el formulario?', action: 'formulario' },
      { label: '❤️ ¿Cómo funciona el apadrinamiento?', action: 'apadrinar' },
      { label: '💬 Hablar con un voluntario', action: 'whatsapp' }
    ]
  },
  apadrinar: {
    text: `❤️ **¿Cómo funciona el Apadrinamiento?**\n\nSi por espacio o tiempo no puedes adoptar, ¡puedes ser el ángel de la guarda de un peludito!\n\n• **Tu aporte mensual** cubre su alimento especial, tratamientos médicos y estancia en el refugio hasta que encuentre familia.\n• **Vínculo especial:** Te enviamos fotos, videos y reportes mensuales de su evolución.\n• **Visitas:** Puedes coordinar visitas para conocer a tu ahijado/a, pasearlo y darle amor.\n• **Elige a quién ayudar:** Puedes seleccionar al perrito o gatito que más necesite apoyo en nuestra sección.`,
    actionLink: { url: '/apadrinar', label: '🐶 Ir a la sección de Apadrinar' },
    options: [
      { label: '💵 ¿Cuánto cuesta apadrinar?', action: 'costos_apadrinar' },
      { label: '📋 ¿Cómo es el formulario de adopción?', action: 'formulario' },
      { label: '🐾 Ver requisitos para adoptar', action: 'requisitos' }
    ]
  },
  costos_apadrinar: {
    text: `💵 **Aportes para Apadrinamiento:**\n\n• No hay un monto obligatorio fijo; sugerimos aportes mensuales voluntarios desde **$15**, **$25** o el valor que nazca de tu corazón.\n• Tu aporte se destina directamente al comedero y atención veterinaria de tu ahijado.\n• Puedes realizar tu aporte mensual mediante **transferencia bancaria directa**, **PayPal** o tarjetas en nuestra pasarela de donaciones.`,
    actionLink: { url: '/donaciones', label: '💳 Ver datos bancarios y donaciones' },
    options: [
      { label: '❤️ ¿Cómo funciona el apadrinamiento?', action: 'apadrinar' },
      { label: '📋 ¿Cómo es el formulario de adopción?', action: 'formulario' },
      { label: '💬 Consultar por WhatsApp', action: 'whatsapp' }
    ]
  },
  catalogo: {
    text: `🐶🐱 **Nuestros Peluditos en Adopción:**\n\nEn nuestro catálogo puedes ver todos los perritos y gatitos rescatados, con sus fotos, edad, historia y personalidad. Desde la ficha de cada uno puedes solicitar su adopción o agendar una cita.`,
    actionLink: { url: '/catalogo', label: '🐾 Explorar Catálogo Completo' },
    options: [
      { label: '📋 ¿Cómo es el formulario de adopción?', action: 'formulario' },
      { label: '🐾 Requisitos para adoptar', action: 'requisitos' },
      { label: '❤️ ¿Cómo funciona el apadrinamiento?', action: 'apadrinar' }
    ]
  },
  whatsapp: {
    text: `💬 **Atención Directa por WhatsApp:**\n\n¿Tienes una duda muy específica o deseas agendar tu cita para conocer a un rescatado? Nuestro equipo de voluntarios te atenderá con gusto.`,
    actionLink: { 
      url: 'https://wa.me/593991234567?text=' + encodeURIComponent('¡Hola Fundación Lucky! 🐾 Quisiera más información sobre la adopción o apadrinamiento de una mascota.'), 
      label: '📲 Escribir a WhatsApp', 
      isExternal: true 
    },
    options: [
      { label: '📋 ¿Cómo es el formulario?', action: 'formulario' },
      { label: '🐾 Requisitos para adoptar', action: 'requisitos' },
      { label: '❤️ ¿Cómo funciona apadrinar?', action: 'apadrinar' }
    ]
  }
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: '¡Hola! 🐾 Soy **LuckyBot**, tu guía en Fundación Lucky.\n\nEstoy aquí **únicamente para resolver tus dudas sobre el formulario de adopción, los requisitos y el programa de apadrinamiento**.\n\n¿Sobre qué te gustaría consultar hoy?',
      options: INITIAL_OPTIONS
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, isTyping]);

  const handleSelectOption = (action: string, label: string) => {
    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: label
    };

    setMessages((prev) => [...prev, userMsg]);
    triggerBotResponse(action);
  };

  const triggerBotResponse = (action: string) => {
    setIsTyping(true);

    setTimeout(() => {
      const data = ANSWERS[action];
      if (data) {
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: data.text,
          options: data.options,
          actionLink: data.actionLink
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        fallbackResponse();
      }
      setIsTyping(false);
    }, 450);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const query = inputText.trim();
    if (!query) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      processUserInput(query);
      setIsTyping(false);
    }, 500);
  };

  // Dedicated logic to only answer questions about Formulario, Requisitos, and Apadrinar
  const processUserInput = (rawText: string) => {
    const text = rawText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // 1. Formulario
    if (
      text.includes('formulario') ||
      text.includes('form') ||
      text.includes('llenar') ||
      text.includes('solicitud') ||
      text.includes('preguntas del formulario') ||
      text.includes('como es el formulario')
    ) {
      triggerDirectResponse('formulario');
      return;
    }

    // 2. Apadrinar / Costos
    if (
      text.includes('apadrina') ||
      text.includes('padrino') ||
      text.includes('madrina') ||
      text.includes('ahijado')
    ) {
      if (text.includes('cuanto') || text.includes('costo') || text.includes('precio') || text.includes('valor') || text.includes('dinero') || text.includes('pagar')) {
        triggerDirectResponse('costos_apadrinar');
      } else {
        triggerDirectResponse('apadrinar');
      }
      return;
    }

    if (text.includes('donar') || text.includes('cuenta') || text.includes('bancari') || text.includes('transfer')) {
      triggerDirectResponse('costos_apadrinar');
      return;
    }

    // 3. Requisitos de Adopción
    if (
      text.includes('requisito') ||
      text.includes('edad') ||
      text.includes('departamento') ||
      text.includes('malla') ||
      text.includes('cerramiento') ||
      text.includes('condicion') ||
      text.includes('papeles') ||
      text.includes('documento')
    ) {
      triggerDirectResponse('requisitos');
      return;
    }

    // 4. Catálogo / Ver mascotas
    if (
      text.includes('catalogo') ||
      text.includes('ver perro') ||
      text.includes('ver gato') ||
      text.includes('mascota') ||
      text.includes('fotos') ||
      text.includes('animal') ||
      text.includes('adoptar')
    ) {
      triggerDirectResponse('catalogo');
      return;
    }

    // 5. Contacto / WhatsApp / Ubicación
    if (
      text.includes('whatsapp') ||
      text.includes('contacto') ||
      text.includes('telefono') ||
      text.includes('celular') ||
      text.includes('donde estan') ||
      text.includes('ubicacion') ||
      text.includes('direccion') ||
      text.includes('horario') ||
      text.includes('visita')
    ) {
      triggerDirectResponse('whatsapp');
      return;
    }

    // 6. Saludos comunes
    if (text.startsWith('hola') || text.startsWith('buenos') || text.startsWith('buenas') || text === 'hey') {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: '¡Hola! 🐾 Con mucho gusto te oriento. Como asistente de Fundación Lucky, estoy especializado únicamente en dudas sobre el **formulario de adopción**, los **requisitos** y cómo **apadrinar** a un peludito.\n\n¿Qué te gustaría consultar?',
        options: INITIAL_OPTIONS
      };
      setMessages((prev) => [...prev, botMsg]);
      return;
    }

    // 7. Agradecimientos
    if (text.includes('gracias') || text.includes('muchas gracias') || text === 'ok' || text === 'listo') {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: '¡Con muchísimo gusto! 🐾 Estamos muy agradecidos por tu amor hacia los animales. Si tienes otra duda sobre adopción o apadrinamiento, aquí estaré.',
        options: [
          { label: '📋 Revisar formulario', action: 'formulario' },
          { label: '❤️ Saber sobre apadrinamiento', action: 'apadrinar' },
          { label: '🐶 Ver animalitos disponibles', action: 'catalogo' }
        ]
      };
      setMessages((prev) => [...prev, botMsg]);
      return;
    }

    // Strict Fallback: When the question is outside scope
    fallbackResponse();
  };

  const triggerDirectResponse = (actionKey: string) => {
    const data = ANSWERS[actionKey];
    if (data) {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: data.text,
        options: data.options,
        actionLink: data.actionLink
      };
      setMessages((prev) => [...prev, botMsg]);
    }
  };

  const fallbackResponse = () => {
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: '🐾 **Lo siento, no puedo responder a esa pregunta.**\n\nComo asistente oficial de Fundación Lucky, **solo estoy capacitado para resolver dudas sobre:**\n• El formulario de adopción y cómo llenarlo.\n• Requisitos para adoptar una mascota.\n• Cómo funciona el programa de apadrinamiento.\n\nPor favor, selecciona o escribe sobre alguno de estos temas:',
      options: INITIAL_OPTIONS
    };
    setMessages((prev) => [...prev, botMsg]);
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'bot',
        text: '¡Conversación reiniciada! 🐾 Recuerda que puedo responder tus dudas sobre el **formulario de adopción**, **requisitos** y cómo **apadrinar**.\n\n¿Por dónde empezamos?',
        options: INITIAL_OPTIONS
      }
    ]);
  };

  return (
    <div className="lucky-chatbot-container" aria-label="Asistente Virtual Fundación Lucky">
      {/* Floating Launcher Button */}
      {!isOpen && (
        <div className="lucky-bot-launcher-wrapper">
          {hasUnread && (
            <div className="lucky-bot-tooltip" onClick={() => setIsOpen(true)}>
              <span>🐾 ¿Dudas sobre adoptar o apadrinar? <strong>¡Pregúntame!</strong></span>
              <button 
                className="lucky-bot-tooltip-close" 
                onClick={(e) => { e.stopPropagation(); setHasUnread(false); }}
                aria-label="Cerrar mensaje"
              >
                ✕
              </button>
            </div>
          )}
          <button
            className="lucky-bot-btn-float"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir chat de ayuda LuckyBot"
          >
            <span className="lucky-bot-btn-icon">🐾</span>
            <span className="lucky-bot-badge-online"></span>
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="lucky-bot-card animate-slide-up">
          {/* Header */}
          <div className="lucky-bot-header">
            <div className="lucky-bot-header-left">
              <div className="lucky-bot-avatar">
                🐶
                <span className="lucky-bot-status-dot"></span>
              </div>
              <div className="lucky-bot-title-group">
                <h3>LuckyBot</h3>
                <p>Guía de Adopción y Apadrinamiento</p>
              </div>
            </div>
            <div className="lucky-bot-header-actions">
              <button
                className="lucky-bot-icon-btn"
                onClick={handleReset}
                title="Reiniciar conversación"
                aria-label="Reiniciar conversación"
              >
                ↺
              </button>
              <button
                className="lucky-bot-icon-btn"
                onClick={() => setIsOpen(false)}
                title="Cerrar chat"
                aria-label="Cerrar chat"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="lucky-bot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`lucky-msg-row ${msg.sender === 'user' ? 'user-row' : 'bot-row'}`}>
                {msg.sender === 'bot' && (
                  <div className="lucky-msg-avatar">🐾</div>
                )}
                <div className="lucky-msg-content-wrapper">
                  <div className={`lucky-msg-bubble ${msg.sender === 'user' ? 'user-bubble' : 'bot-bubble'}`}>
                    {/* Format bold and line breaks */}
                    {msg.text.split('\n').map((line, idx) => {
                      if (!line.trim()) return <br key={idx} />;
                      
                      // Simple bold formatter for **text**
                      const parts = line.split(/(\*\*.*?\*\*)/g);
                      return (
                        <p key={idx} style={{ margin: '3px 0' }}>
                          {parts.map((part, pIdx) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                              return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
                            }
                            return part;
                          })}
                        </p>
                      );
                    })}

                    {/* Action link if available */}
                    {msg.actionLink && (
                      <div className="lucky-msg-link-box">
                        {msg.actionLink.isExternal ? (
                          <a
                            href={msg.actionLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lucky-msg-btn-link"
                          >
                            {msg.actionLink.label} &rarr;
                          </a>
                        ) : (
                          <Link href={msg.actionLink.url} className="lucky-msg-btn-link">
                            {msg.actionLink.label} &rarr;
                          </Link>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Option pills if provided */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="lucky-msg-options">
                      {msg.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          className="lucky-option-pill"
                          onClick={() => handleSelectOption(opt.action, opt.label)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="lucky-msg-row bot-row">
                <div className="lucky-msg-avatar">🐾</div>
                <div className="lucky-typing-bubble">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <form className="lucky-bot-footer" onSubmit={handleSend}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Escribe tu duda sobre adopción o apadrinar..."
              className="lucky-bot-input"
            />
            <button
              type="submit"
              className="lucky-bot-send-btn"
              disabled={!inputText.trim() || isTyping}
              aria-label="Enviar pregunta"
            >
              ➤
            </button>
          </form>
          
          <div className="lucky-bot-badge-footer">
            <span>Solo responde consultas de adopción y apadrinamiento • Fundación Lucky</span>
          </div>
        </div>
      )}
    </div>
  );
}

