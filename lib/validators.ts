import dns from 'dns/promises';

// Configure public reliable DNS resolvers (Google & Cloudflare) for consistent MX lookups
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Ignore in environments where setting servers is restricted
}

// 1. Verificación de existencia real del correo y su dominio
export async function verifyEmail(email: string): Promise<{ valid: boolean; error?: string }> {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Por favor ingresa un correo electrónico.' };
  }

  const cleanEmail = email.trim().toLowerCase();

  // A. Validación de formato de correo estándar RFC 5322
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(cleanEmail)) {
    return { valid: false, error: 'El formato del correo electrónico no es válido. Ejemplo: usuario@gmail.com' };
  }

  const parts = cleanEmail.split('@');
  if (parts.length !== 2) {
    return { valid: false, error: 'El correo electrónico no es válido.' };
  }

  const [username, domain] = parts;

  if (username.length === 0 || domain.length === 0) {
    return { valid: false, error: 'El correo electrónico está incompleto.' };
  }

  // B. Detección de errores tipográficos comunes en dominios
  const typoSuggestions: Record<string, string> = {
    'gmai.com': 'gmail.com',
    'gmail.con': 'gmail.com',
    'gmaill.com': 'gmail.com',
    'gamil.com': 'gmail.com',
    'hotmial.com': 'hotmail.com',
    'hotmai.com': 'hotmail.com',
    'outlok.com': 'outlook.com',
    'outloo.com': 'outlook.com',
    'yaho.com': 'yahoo.com',
    'yahooo.com': 'yahoo.com',
  };

  if (typoSuggestions[domain]) {
    return {
      valid: false,
      error: `¿Quisiste decir @${typoSuggestions[domain]}? Verifica la ortografía de tu correo.`,
    };
  }

  // C. Verificación de existencia de servidores MX en DNS (comprueba si el dominio de correo existe)
  try {
    const mxRecords = await dns.resolveMx(domain);
    if (!mxRecords || mxRecords.length === 0) {
      return {
        valid: false,
        error: `El dominio "@${domain}" no existe o no tiene un servidor de correo para recibir mensajes.`,
      };
    }
  } catch (err: any) {
    if (err.code === 'ENOTFOUND' || err.code === 'ENODATA' || err.code === 'ESERVFAIL') {
      return {
        valid: false,
        error: `El correo "@${domain}" no existe. Ingresa un correo electrónico real (ej: Gmail, Hotmail, Outlook, o correo institucional).`,
      };
    }
    // En caso de bloqueo de red local temporal en DNS, permitimos continuar si tiene formato válido
    console.warn(`DNS check warning for ${domain}:`, err.message);
  }

  return { valid: true };
}

// 2. Validación de seguridad de contraseña (letras, números y carácter especial)
export function validatePassword(password: string): { valid: boolean; error?: string } {
  if (!password || typeof password !== 'string') {
    return { valid: false, error: 'La contraseña es requerida.' };
  }

  if (password.length < 8) {
    return { valid: false, error: 'La contraseña debe tener al menos 8 caracteres.' };
  }

  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  // Caracteres especiales: !@#$%^&*()_+-=[]{};':"|,.<>/?`~
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(password);

  if (!hasLetter) {
    return { valid: false, error: 'La contraseña debe contener al menos una letra.' };
  }

  if (!hasNumber) {
    return { valid: false, error: 'La contraseña debe contener al menos un número.' };
  }

  if (!hasSpecial) {
    return {
      valid: false,
      error: 'La contraseña debe incluir al menos un carácter especial (ejemplo: @, #, $, %, &, *, etc.).',
    };
  }

  return { valid: true };
}

