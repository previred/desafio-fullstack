import { ROUTES } from "@/common/constants/router.constant";
import { User } from "@/common/interfaces/user";
import { formatDate, formatFullName, formatRut } from "@/common/utils/formatters";
import { confirmDeletion } from "@/common/utils/swal.util";
import LoadingSpinner from "@/components/loading-spinner";
import MenuContainer from "@/components/menu-container";
import PrimaryButton from "@/components/primary-button";
import Link from "next/link";

type UsersTableProps = {
  users: User[];
  loading: boolean;
  deleteUser: (userId: number) => Promise<void>;
};

const TABLE_CLASSES = {
  cell: "px-4 py-3 text-sm text-gray-700",
  column: "px-4 py-3 text-sm font-semibold text-gray-600 text-left",
};

export default function UserTable({ users, loading, deleteUser }: UsersTableProps) {
  const handleDelete = async (userId: number) => {
    if (await confirmDeletion()) {
      await deleteUser(userId);
    }
  };

  return (
    <MenuContainer>
      {loading ? (
        <LoadingSpinner />
      ) : users.length === 0 ? (
        <p className="text-center text-gray-500">No hay usuarios registrados.</p>
      ) : (
        <table className="min-w-full table-auto">
          <thead>
            <tr className="border-b">
              {["Usuario", "RUT", "Fecha Nacimiento", "Correo", "", ""].map((header, index) => (
                <th key={index} scope="col" className={TABLE_CLASSES.column}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-100">
                <td className={TABLE_CLASSES.cell}>{formatFullName(user)}</td>
                <td className={TABLE_CLASSES.cell}>{formatRut(user.rut, user.dv)}</td>
                <td className={TABLE_CLASSES.cell}>{formatDate(user.fechaNacimiento)}</td>
                <td className={TABLE_CLASSES.cell}>{user.correoElectronico || "No disponible"}</td>
                <td className={TABLE_CLASSES.cell}>

                  <Link href={`${ROUTES.USER_EDIT}/${user.id ?? 0}`}>
                    <PrimaryButton
                      text="Editar"
                    />
                  </Link>

                </td>
                <td className={TABLE_CLASSES.cell}>
                  <PrimaryButton
                    text="Eliminar"
                    onClick={() => handleDelete(user?.id ?? 0)}
                    color="bg-red-500 hover:bg-red-600"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )
      }
    </MenuContainer >
  );
}
