import { PaymentInputForm, UpdatePago } from "@/types/pago.schema";
import { API_URL } from "@/lib/api";
import { getErrorMessage } from "@/lib/error/handle-error";

//Guardar pago
export async function createPago(pago: PaymentInputForm) {
  const respuesta = await fetch(`${API_URL}/pagos`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(pago),
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    await getErrorMessage(respuesta, "No se pudo guardar");
  }

  return await respuesta.json();
}

//Obtener pagos
export async function getAllPagos() {
  const respuesta = await fetch(`${API_URL}/pagos`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    await getErrorMessage(respuesta, "No se obtuvieron los datos");
  }

  return respuesta.json();
}

//Editar Pagos
export async function updatePagos(pago: UpdatePago) {
  const respuesta = await fetch(`${API_URL}/pagos/${pago.id}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(pago),
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    await getErrorMessage(respuesta, "No se pudo actualizar");
  }

  return respuesta.json();
}

// Eliminar Pagos

export async function deletePagos(id: number) {
  const respuesta = await fetch(`${API_URL}/pagos/${id}`, {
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
    await getErrorMessage(respuesta, "No se pudo eliminar");
  }

  return id;
}

//Monto total
export async function totalMontoMeses() {
  const respuesta = await fetch(`${API_URL}/meses-monto-total`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    await getErrorMessage(respuesta, "No se pudo obtener los montos");
  }

  return respuesta.json();
}

//Top recibos
export async function topRecibosActuales() {
  const respuesta = await fetch(`${API_URL}/top-recibos`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      throw new Error("Tu sesión expiró. Inicia sesión de nuevo.");
    }
    await getErrorMessage(
      respuesta,
      "No se pudideron mostrar los recibos más altos",
    );
  }

  return respuesta.json();
}
