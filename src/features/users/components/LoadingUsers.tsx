import { useTheme } from "../../../theme/themeContext"

const LoadingUsers = () => {

    const { colors } = useTheme()
    return (
        <div
            style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
            }}
            className="w-full rounded-2xl border p-6"
        >
            Cargando usuarios...
        </div>
    )
}

export default LoadingUsers