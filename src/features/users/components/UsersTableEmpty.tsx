
import { UserX } from "lucide-react";
import { useTheme } from "../../../theme/themeContext";

const UsersTableEmpty = () => {
  const { colors } = useTheme();

  return (
    <div
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
      }}
      className="w-full rounded-2xl border px-6 py-12"
    >
      <div className="flex flex-col items-center justify-center gap-3 text-center">
        <div
          style={{ borderColor: colors.border, color: colors.mutedText }}
          className="rounded-full border p-3"
        >
          <UserX size={22} />
        </div>

        <h3 className="text-lg font-semibold">No hay usuarios para mostrar</h3>

        <p style={{ color: colors.mutedText }} className="text-sm">
          Aun no se han creado usuarios.
        </p>
      </div>
    </div>
  );
};


export default UsersTableEmpty