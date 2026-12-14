const MENSAJES: Record<string, string> = {
  // Mensaje genérico no dice si falló el correo o la contraseña
  INVALID_EMAIL_OR_PASSWORD: "Correo o contraseña incorrectos",
  USER_ALREADY_EXISTS: "Ya existe una cuenta con ese correo",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Ya existe una cuenta con ese correo",
  EMAIL_NOT_VERIFIED: "Debes verificar tu correo antes de iniciar sesión",
  INVALID_EMAIL: "El correo no es válido",
  PASSWORD_TOO_SHORT: "La contraseña es demasiado corta",
  PASSWORD_TOO_LONG: "La contraseña es demasiado larga",
};

export function getAuthErrorMessage(error: {
  code?: string;
  status?: number;
  message?: string;
}) {
  // Better Auth limita los intentos de login: responde 429
  if (error.status === 429) {
    return "Demasiados intentos. Espera un momento e inténtalo de nuevo.";
  }
  if (error.code && MENSAJES[error.code]) {
    return MENSAJES[error.code];
  }
console.warn("Codigo sin traducir", error.message, error.code)
  return "Ocurrió un error. Inténtalo de nuevo.";
}
