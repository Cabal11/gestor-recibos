// components/auth/auth-styles.ts
// Un solo lugar con el estilo de login y registro, para que se vean como un mismo sistema.
// Usan los tokens de tu tema (card, border, primary, etc.), así que respetan tu paleta.

// Tarjeta: superficie suave, borde translúcido, sombra amplia y de baja opacidad
export const authCard =
  "relative overflow-hidden rounded-2xl border-border/60 bg-card/80 py-8 shadow-xl shadow-black/20 ring-1 ring-foreground/5 backdrop-blur-sm";

// Línea de luz casi imperceptible en el borde superior (da sensación de elevación)
export const authCardHighlight =
  "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent";

export const authTitle = "text-xl font-semibold tracking-tight";

// Input: más alto, esquinas redondeadas, sombra interior leve y anillo de foco suave
export const authInput =
  "h-11 rounded-xl border-border/60 bg-background/40 px-4 shadow-inner shadow-black/10 transition-all placeholder:text-muted-foreground/60 focus-visible:border-primary/60 focus-visible:ring-4 focus-visible:ring-primary/15";

// Botón principal: sube un poco al pasar el mouse y se hunde al presionar
export const authButton =
  "h-11 w-full rounded-xl font-medium shadow-md shadow-primary/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

// Enlaces: el secundario (olvidaste contraseña) atenuado, el de acción (registro/login) resaltado
export const authLinkMuted =
  "text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";

export const authLink =
  "font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline";
