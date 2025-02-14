import Container from "@/components/container";
import Title from "@/components/title";
import Breadcrumb from "@/components/breadcrumb";
import MenuPanel from "@/components/menu-panel";
import UserUpdateForm from "../../ui/users/update-form";
import { ROUTES } from "@/common/constants/router.constant";
import { use } from "react";

interface UserEditPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default function UserEditPage({ params }: UserEditPageProps) {

    const { id: userId } = use(params);

    return (
        <Container>
            <Title>Editar usuario</Title>
            <MenuPanel>
                <Breadcrumb
                    links={[
                        { name: "Usuarios", href: ROUTES.USERS_LIST },
                        { name: "Editar", href: ROUTES.USER_EDIT, disabled: true },
                    ]}
                />
            </MenuPanel>
            <UserUpdateForm userId={+userId} />
        </Container>
    );
}
