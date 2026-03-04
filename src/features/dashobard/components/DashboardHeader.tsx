import { memo } from 'react'
import { Users } from 'lucide-react'
import { useTheme } from '../../../theme/themeContext'
import { ThemeSwitch } from './ThemeSwitch'

const DashboardHeader = () => {
    const { colors } = useTheme()

    return (
        <header
            style={{
                backgroundColor: colors.background,
                borderBottom: `1px solid ${colors.border}`,
                boxShadow: `0 0 10px 0 ${colors.overlay}`,
                position: 'sticky',
                color: colors.text,
            }}
            className="border-b">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                    <div
                        style={{
                            backgroundColor: colors.primary,
                        }}
                        className="flex size-9 items-center justify-center rounded-lg">
                        <Users className="size-5 text-primary-foreground" color={colors.primaryText} />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold leading-tight" style={{ color: colors.text }}>
                            Panel de Usuarios
                        </h1>
                        <p className="text-xs" style={{ color: colors.mutedText }}>
                            Administración y gestión
                        </p>
                    </div>
                </div>
                <ThemeSwitch />

            </div>


        </header>
    )
}

export default memo(DashboardHeader)