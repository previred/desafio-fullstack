import { Plus, Search, X } from "lucide-react";
import { Input } from "../../../shared/ui/Input";
import Button from "../../../shared/ui/Button";
import { useTheme } from "../../../theme/themeContext";
import { spacing } from "../../../theme/spacing";
import { memo, useEffect, useRef, useState } from "react";

interface ToolbarProps {
    onCreate: () => void;
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>
}

const Toolbar = ({ onCreate, search, setSearch }: ToolbarProps) => {
    const { colors } = useTheme();
    const [inputValue, setInputValue] = useState(search);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setInputValue(search);
    }, [search]);

    const handleChange = (nextValue: string) => {
        setInputValue(nextValue);

        if (debounceRef.current) clearTimeout(debounceRef.current);

        debounceRef.current = setTimeout(() => {
            setSearch(nextValue);
        }, 500);
    };

    const handleClear = () => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        setInputValue("");
        setSearch("");
    };

    return (
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    type="text"
                    placeholder="Buscar por nombre o email..."
                    value={inputValue}
                    onChange={(e) => handleChange(e.target.value)}
                    style={{ paddingLeft: "32px" }}
                />

                {inputValue && (
                    <X
                        style={{ backgroundColor: colors.border }}
                        size={spacing.xl}
                        className="cursor-pointer rounded-full p-1 absolute right-3 top-1/2 -translate-y-1/2"
                        onClick={handleClear}
                    />
                )}
            </div>

            <Button onClick={onCreate} className="shrink-0" label="Nuevo Usuario">
                <Plus className="mr-2 size-4" />
            </Button>
        </div>
    );
};


export default memo(Toolbar)
