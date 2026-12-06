"use server";

import { ContratoInputForm, ContratoUpdate } from "@/types/contrato.schema";
import { API_URL } from "@/lib/api";
import { cookies } from "next/headers";

//Los mensajes de error controlados del backend
//vienen en la propiedad message

//Validar errores de red y del server

// Obtener todos los Contratos
export async function getContratos() {
  const cookieStore = await cookies();
  const respuesta = await fetch(`${API_URL}/api/contratos`, {
    method: "GET",
    
    headers: {
      Accept: "application/json",
      Cookie: cookieStore.toString(),
    },
    cache: "no-store"
  });

  if (!respuesta.ok) {
    throw Error(`No se obtuvieron los datos ${respuesta.status}`);
  }

  return respuesta.json();
}

// Obtener un Contrato por ID
export async function getContrato(id: number) {
  try {
    const respuesta = await fetch(`${API_URL}/api/contratos/${id}`, {
      method: "GET",
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
    });
    if (!respuesta.ok) {
      throw new Error(`No se obtuvieron los datos: ${respuesta.status}`);
    }

    return respuesta.json();
  } catch (error) {
    console.error(error);
    if (error instanceof TypeError) {
      throw new Error("Problemas al conectar con el servidor");
    }
    throw Error;
  }
}

// Crear Contrato
export async function createContrato(contrato: ContratoInputForm) {
  try {
    
    const respuesta = await fetch(`${API_URL}/api/contratos`, {
      method: "POST",
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(contrato),
    });

    if (!respuesta.ok) {
      throw Error(`No se crearon los datos ${respuesta.status}`);
    }

    return respuesta.json();
  } catch (error) {
    console.log(error)
  }
}

// Editar Contrato
export async function editContrato(contrato: ContratoUpdate) {
  const respuesta = await fetch(`${API_URL}/api/contratos/${contrato.id}`, {
    method: "PUT",
    credentials: "include",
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
    credentials: "include",
    headers: {
      "content-type": "application/json",
    },
  });

  if (!respuesta.ok) {
    throw Error("No se eliminaron los datos");
  }

  return id;
}
