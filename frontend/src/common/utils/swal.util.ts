import Swal from "sweetalert2";

export const confirmDeletion = async (): Promise<boolean> => {
    const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "¡Esta acción no se puede deshacer!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
    });

    return result.isConfirmed;
};
