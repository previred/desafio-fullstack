import { lazy, useState } from "react"
import DashboardHeader from "../features/dashobard/components/DashboardHeader"
import Toolbar from "../features/dashobard/components/Toolbar"
import UsersTable from "../features/users/components/UsersTable"
import { useCreateUser } from "../features/users/hooks/useUsers"
import { useTheme } from "../theme/themeContext"

const FormModalLazy = lazy(() => import('../shared/ui/FormModal'));

export function HomeScreen() {

    const createMutation = useCreateUser();
    const { colors } = useTheme();

    const [open, setOpen] = useState<boolean>(false);
    const [search, setSearch] = useState('');

    const openCreate = () => {
        setOpen(true);
    };

    return (
        <div
            style={{
                backgroundColor: colors.background,
                color: colors.text,
            }}
            className="min-h-screen"
        >

            <DashboardHeader />

            <main className="mx-auto max-w-6xl px-6 py-8">
                <Toolbar onCreate={openCreate} search={search} setSearch={setSearch} />
                <UsersTable search={search} />
            </main>

            {open && (
                <FormModalLazy
                    open={open}
                    isSubmitting={createMutation.isPending}
                    onClose={() => setOpen(false)}
                    onSubmit={async (values) => {
                        await createMutation.mutateAsync(values);
                        setOpen(false);
                    }}
                />
            )}

        </div>
    )
}
