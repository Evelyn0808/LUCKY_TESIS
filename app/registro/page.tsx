'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  
  // Step 1: User Data, Step 2: Verification Code
  const [step, setStep] = useState<1 | 2>(1);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [code, setCode] = useState('');
  
  // UI states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Password rules validation helpers
  const hasMinLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(password);

  // Step 1: Send real verification code to email
  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    // Validar contraseña antes de enviar código
    if (!hasMinLength || !hasLetter || !hasNumber || !hasSpecial) {
      setError('La contraseña debe tener mínimo 8 caracteres e incluir letras, números y al menos un carácter especial (ej: !@#$%).');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: email.trim().toLowerCase(),
          password 
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStep(2);
        setSuccessMsg(`¡Código enviado! Abre la bandeja de entrada de tu correo: ${email}`);
      } else {
        setError(data.error || 'No se pudo enviar el código de verificación.');
      }
    } catch (err) {
      setError('Error de conexión al verificar el correo. Intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify code and register user in DB
  const handleVerifyAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          code: code.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccessMsg(`¡Cuenta verificada y creada con éxito (ID: ${data.userId})! Redirigiendo al login...`);
        setTimeout(() => {
          router.push('/iniciar-sesion?registered=true');
        }, 1200);
      } else {
        setError(data.error || 'Código incorrecto o expirado');
      }
    } catch (err) {
      setError('Error de red al registrar. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  // Resend code handler
  const handleResend = async () => {
    setError('');
    setSuccessMsg('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: email.trim().toLowerCase(),
          password 
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccessMsg(`Se ha reenviado un nuevo código a tu correo: ${email}`);
      } else {
        setError(data.error || 'No se pudo reenviar el código.');
      }
    } catch (err) {
      setError('Error al reenviar el código.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-bg-light)', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '480px', backgroundColor: 'var(--color-bg-white)', padding: '40px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-soft)' }}>
        
        {/* Header with Step Indicator */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: '#fff7ed', borderRadius: '20px', color: '#ea580c', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
            <span>🐾 Fundación Lucky</span> • <span>Paso {step} de 2</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', margin: '4px 0 8px', color: '#1f2937' }}>
            {step === 1 ? 'Crear Cuenta' : 'Verificar Buzón Real'}
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#6b7280', margin: 0 }}>
            {step === 1 
              ? 'Ingresa tus datos reales para comenzar tu registro' 
              : `Ingresa el código de 6 dígitos que enviamos a:`}
          </p>
          {step === 2 && (
            <p style={{ fontWeight: 700, color: '#f97316', margin: '4px 0 0', fontSize: '0.95rem' }}>
              {email}
            </p>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div style={{ color: '#dc2626', marginBottom: '18px', textAlign: 'center', backgroundColor: '#fef2f2', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid #fecaca', fontSize: '13.5px', lineHeight: 1.4 }}>
            ⚠️ <strong>Atención:</strong> {error}
          </div>
        )}

        {/* Success Alert */}
        {successMsg && (
          <div style={{ color: '#15803d', marginBottom: '18px', textAlign: 'center', backgroundColor: '#f0fdf4', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid #bbf7d0', fontSize: '13.5px' }}>
            ✅ {successMsg}
          </div>
        )}

        {/* STEP 1: Registration Form */}
        {step === 1 && (
          <form onSubmit={handleSendCode} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Nombre completo
              </label>
              <input 
                type="text" 
                placeholder="Ej: Carolina Morales" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
                style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid #d1d5db', outline: 'none', fontSize: '14px' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Correo electrónico real (debes poder abrirlo)
              </label>
              <input 
                type="email" 
                placeholder="tu_correo@gmail.com o tu_correo@yavirac.edu.ec" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid #d1d5db', outline: 'none', fontSize: '14px' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Contraseña
              </label>
              <input 
                type="password" 
                placeholder="Mínimo 8 caracteres (letras, números y signo)" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid #d1d5db', outline: 'none', fontSize: '14px' }}
              />

              {/* Password Requirements Checklist */}
              {password.length > 0 && (
                <div style={{ marginTop: '8px', padding: '10px 12px', background: '#f9fafb', borderRadius: '8px', fontSize: '12px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }}>
                  <span style={{ color: hasMinLength ? '#16a34a' : '#9ca3af' }}>
                    {hasMinLength ? '✓' : '○'} Mínimo 8 caracteres
                  </span>
                  <span style={{ color: hasLetter ? '#16a34a' : '#9ca3af' }}>
                    {hasLetter ? '✓' : '○'} Contiene letras
                  </span>
                  <span style={{ color: hasNumber ? '#16a34a' : '#9ca3af' }}>
                    {hasNumber ? '✓' : '○'} Contiene números (0-9)
                  </span>
                  <span style={{ color: hasSpecial ? '#16a34a' : '#9ca3af' }}>
                    {hasSpecial ? '✓' : '○'} Carácter especial (!@#$%)
                  </span>
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                Confirmar contraseña
              </label>
              <input 
                type="password" 
                placeholder="Repite tu contraseña" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required 
                style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid #d1d5db', outline: 'none', fontSize: '14px' }}
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              disabled={isLoading}
              style={{ marginTop: '10px', width: '100%', padding: '13px', fontSize: '15px', fontWeight: 700, cursor: isLoading ? 'not-allowed' : 'pointer' }}
            >
              {isLoading ? 'Enviando correo real...' : 'Enviar Código a mi Correo ✉️'}
            </button>
          </form>
        )}

        {/* STEP 2: Code Verification from Real Inbox */}
        {step === 2 && (
          <form onSubmit={handleVerifyAndRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '13px', color: '#4b5563', marginBottom: '14px', lineHeight: 1.5 }}>
                Hemos enviado un correo con el código a <strong>{email}</strong>.<br/>
                Revisa tu <strong>Bandeja de Entrada</strong> o carpeta de <strong>Spam / Correo no deseado</strong>.
              </p>
              
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '10px' }}>
                Escribe el código recibido:
              </label>
              <input 
                type="text" 
                maxLength={6}
                placeholder="••••••" 
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} // Solo números
                required 
                autoFocus
                style={{ 
                  width: '100%', 
                  padding: '14px', 
                  borderRadius: 'var(--radius-md)', 
                  border: '2px solid #f97316', 
                  outline: 'none', 
                  fontSize: '24px', 
                  textAlign: 'center', 
                  letterSpacing: '8px', 
                  fontWeight: 800,
                  color: '#1f2937'
                }}
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              disabled={isLoading || code.length !== 6}
              style={{ width: '100%', padding: '13px', fontSize: '15px', fontWeight: 700, cursor: (isLoading || code.length !== 6) ? 'not-allowed' : 'pointer' }}
            >
              {isLoading ? 'Verificando código...' : 'Confirmar y Activar Cuenta 🐾'}
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => { setStep(1); setError(''); setSuccessMsg(''); }}
                style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', textDecoration: 'underline' }}
              >
                ← Cambiar correo
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={isLoading}
                style={{ background: 'none', border: 'none', color: '#f97316', fontWeight: 700, cursor: isLoading ? 'not-allowed' : 'pointer' }}
              >
                Reenviar código
              </button>
            </div>
          </form>
        )}

        {/* Footer Links */}
        <p style={{ marginTop: '28px', textAlign: 'center', fontSize: '0.9rem', color: '#4b5563' }}>
          ¿Ya tienes cuenta?{' '}
          <Link href="/iniciar-sesion" style={{ color: '#f97316', fontWeight: 'bold' }}>
            Inicia sesión
          </Link>
        </p>

        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          <Link href="/" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            ← Volver al inicio
          </Link>
        </div>

      </div>
    </div>
  );
}
