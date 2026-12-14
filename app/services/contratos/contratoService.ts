import { ContratoInputForm, ContratoUpdate } from "@/types/contrato.schema";
import { API_URL } from "@/lib/api";
import { getErrorMessage } from "@/lib/error/handle-error";


// Obtener todos los Contratos
export async function getContratos() {
  const respuesta = await fetch(`${API_URL}/contratos`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    throw new Error(
      await getErrorMessage(respuesta, "No se obtuvieron los datos"),
    );
  }

  return respuesta.json();
}

// Obtener un Contrato por ID
export async function getContrato(id: number) {
  const respuesta = await fetch(`${API_URL}/contratos/${id}`, {
    method: "GET",
    credentials: "include",
    headers: {
      "content-type": "application/json",
    },
  });
  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    throw new Error(
      await getErrorMessage(respuesta, "No se obtuvo el contrato"),
    );
  }

  return respuesta.json();
}

// Crear Contrato
export async function createContrato(contrato: ContratoInputForm) {
  const respuesta = await fetch(`${API_URL}/contratos`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(contrato),
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    throw new Error(await getErrorMessage(respuesta, "No se pudo guardar"));
  }

  return respuesta.json();
}

// Editar Contrato
export async function editContrato(contrato: ContratoUpdate) {
  const respuesta = await fetch(`${API_URL}/contratos/${contrato.id}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(contrato),
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    throw new Error(await getErrorMessage(respuesta, "No se pudo actualizar"));
  }

  return respuesta.json();
}

// Eliminar Contrato
export async function deleteContrato(id: number) {
  const respuesta = await fetch(`${API_URL}/contratos/${id}`, {
    method: "DELETE",

    headers: {
      Accept: "application/json",
      "content-type": "application/json",
    },
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    throw new Error(await getErrorMessage(respuesta, "No se pudo eliminar"));
  }

  return id;
}
