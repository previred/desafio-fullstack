import { useTheme } from "../../theme/themeContext";

const Loading = () => {
    const { colors } = useTheme()
    return (
        <div className="fixed flex-col inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-full animate-spin
                    border-8 border-dashed border-purple-500 border-t-transparent"></div>

            <p style={{
                color: colors.text
            }}>Cargando...</p>
        </div>
    );
};

export default Loading