"use server";

import { ContratoInputForm, ContratoUpdate} from "@/shared/contrato.schema"
import { API_URL } from "@/lib/api";

//Los mensajes de error controlados del backend
//vienen en la propiedad message

//Validar errores de red y del server

// Obtener todos los Contratos
export async function getContratos() {
  const respuesta = await fetch(`${API_URL}/api/contratos`, {
    method: "GET",
    headers: {
      "content-type": "application/json",
    },
  });

  if (!respuesta.ok) {
    throw Error("No se obtuvieron los datos");
  }

  return respuesta.json();
}

// Obtener un Contrato por ID
export async function getContrato(id: number) {
  try {
    const respuesta = await fetch(`${API_URL}/api/contratos/${id}`, {
      method: "GET",
      headers: {
        "content-type": "application/json",
      },
    });
    if (!respuesta.ok) {
      
      throw new Error(`No se obtuvieron los datos: ${respuesta.status}`);
    }

    return respuesta.json();
  } catch (error) {
    console.error(error)
    if (error instanceof TypeError) {
      throw new Error("Problemas al conectar con el servidor");
    }
    throw Error;
  }
}

// Crear Contrato
export async function createContrato(contrato: ContratoInputForm) {
  const respuesta = await fetch(`${API_URL}/api/contratos`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(contrato),
  });

  if (!respuesta.ok) {
    throw Error("No se crearon los datos");
  }

  return respuesta.json();
}

// Editar Contrato
export async function editContrato(contrato: ContratoUpdate) {
  const respuesta = await fetch(`${API_URL}/api/contratos/${contrato.id}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(contrato),
  });

  if (!respuesta.ok) {
    throw Error("No se editaron los datos");
  }

  return respuesta.json();
}

// Eliminar Contrato
export async function deleteContrato(id: number) {
  const respuesta = await fetch(`${API_URL}/api/contratos/${id}`, {
    method: "DELETE",
    headers: {
      "content-type": "application/json",
    },
  });

  if (!respuesta.ok) {
    throw Error("No se eliminaron los datos");
  }

  return id;
}
