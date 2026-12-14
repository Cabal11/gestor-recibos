//Manejo de errores
export async function getErrorMessage(res: Response, fallback: string) {
  try {
    const data = await res.json();
    //Backend responde con message
    return data.message ?? fallback;
  } catch {
    return fallback;
  }
}
