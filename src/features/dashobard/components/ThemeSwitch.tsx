
import { useTheme } from "../../../theme/themeContext"

export const ThemeSwitch = () => {
    const { theme, toggleTheme, colors } = useTheme()
    const isDarkMode = theme === "dark"

    return (
        <div className="flex items-center gap-2">
            <div className="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                <input
                    type="checkbox"
                    name="toggle-theme"
                    id="toggle-theme"
                    checked={isDarkMode}
                    onChange={toggleTheme}
                    className="peer sr-only"
                />
                <label
                    htmlFor="toggle-theme"
                    className="block h-6 cursor-pointer rounded-full transition-colors"
                    style={{ backgroundColor: isDarkMode ? colors.primary : colors.border }}
                />
                <span
                    className="pointer-events-none absolute left-0.5 top-0.5 block h-5 w-5 rounded-full transition-transform"
                    style={{
                        backgroundColor: colors.surface,
                        transform: isDarkMode ? "translateX(16px)" : "translateX(0px)",
                    }}
                />
            </div>
            <label htmlFor="toggle-theme" className="text-xs" style={{ color: colors.text }}>
                {isDarkMode ? "Tema Oscuro" : "Tema Claro"}
            </label>
        </div>
    )
}
