import { useTheme } from '../../../theme/themeContext'

interface Props {
    searchParam: string
}

const UserNotFound = ({ searchParam }: Props) => {
    const { colors } = useTheme()
    return (
        <div
            style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
            }}
            className="w-full overflow-hidden rounded-2xl border p-6"
        >
            No hay resultados para: <b>{searchParam}</b>
        </div>
    )
}

export default UserNotFound