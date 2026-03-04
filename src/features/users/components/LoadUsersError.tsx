import { useTheme } from '../../../theme/themeContext'

const LoadUsersError = () => {
    const { colors } = useTheme()
    return (
        <div
            style={{
                borderColor: colors.border,
            }}
            className="w-full rounded-2xl border p-6 bg-red-100 text-red-700"
        >
            Ocurrio un error cargando los datos
        </div>
    )
}

export default LoadUsersError