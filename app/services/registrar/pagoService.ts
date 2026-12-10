"use server";

import { PaymentInputForm, UpdatePago } from "@/types/pago.schema";
import { API_URL } from "@/lib/api";
import { cookies } from "next/headers";

//Guardar pago
export async function createPago(pago: PaymentInputForm) {
  const cookieStore = await cookies();
  const respuesta = await fetch(`${API_URL}/api/pagos`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
      Cookie: cookieStore.toString(),
    },
    body: JSON.stringify(pago),
  });

  if (!respuesta.ok) {
    const error = await respuesta.text();
    throw Error(`No se pudo guardar: ${error}`);
  }

  return await respuesta.json();
}

//Obtener pagos
export async function getAllPagos() {
  const cookieStore = await cookies();
  const respuesta = await fetch(`${API_URL}/api/pagos`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Cookie: cookieStore.toString(),
    },
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const error = await respuesta.text();
    throw Error(`No se obtuvieron los datos: ${error}`);
  }

  return respuesta.json();
}

//Editar Pagos
export async function updatePagos(pago: UpdatePago) {
  const cookieStore = await cookies();
  const respuesta = await fetch(`${API_URL}/api/pagos/${pago.id}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
      Cookie: cookieStore.toString(),
    },
    body: JSON.stringify(pago),
  });

  if (!respuesta.ok) {
    const error = await respuesta.text();
    throw Error(`No se actualizaron los datos ${error}`);
  }

  return respuesta.json();
}

// Eliminar Pagos

export async function deletePagos(id: number) {
  const cookieStore = await cookies();
  const respuesta = await fetch(`${API_URL}/api/pagos/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
      Cookie: cookieStore.toString(),
    },
  });

  if (!respuesta.ok) {
    const error = await respuesta.text();
    throw Error(`No se eliminaron los datos ${error}`);
  }

  return id;
}

//Monto total
export async function totalMontoMeses() {
  const cookieStore = await cookies();
  const respuesta = await fetch(`${API_URL}/api/meses-monto-total`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Cookie: cookieStore.toString(),
    },
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const error = await respuesta.text();
    throw Error(`No se obtuvieron los datos: ${error}`);
  }

  return respuesta.json();
}

//Top recibos
export async function topRecibosActuales() {
  const cookieStore = await cookies();
  const respuesta = await fetch(`${API_URL}/api/top-recibos`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Cookie: cookieStore.toString(),
    },
    cache: "no-store",
  });

  if (!respuesta.ok) {
    const error = await respuesta.text();
    throw Error(`No se obtuvieron los datos del top: ${error}`);
  }

  return respuesta.json();
}
