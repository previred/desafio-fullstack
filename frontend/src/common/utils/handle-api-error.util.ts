import Swal from "sweetalert2";
import { ApiErrorResponse } from "../types/api-error-response.type";

export function handleApiError(error: unknown) {
    if (typeof error === "object" && error !== null && "data" in error) {
        const response = error as { data?: ApiErrorResponse };
        Swal.fire({
            icon: "error",
            title: response.data?.message || "Error",
            html: response.data?.errors ? response.data.errors.join("<br/>") : "Ocurrió un error inesperado",
            confirmButtonText: "Aceptar",
        });
    } else {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Ocurrió un error inesperado",
            confirmButtonText: "Aceptar",
        });
    }
}
