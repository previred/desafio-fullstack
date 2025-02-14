import Container from "@/components/container";
import Title from "@/components/title";
import Breadcrumb from "@/components/breadcrumb";
import UserCreateForm from "../ui/users/create-form";
import MenuPanel from "@/components/menu-panel";
import { ROUTES } from "@/common/constants/router.constant";

const UserNewPage: React.FC = () => {
    return (
        <Container>
            <Title>Crear usuario</Title>
            <MenuPanel>
                <Breadcrumb
                    links={[
                        { name: "Usuarios", href: ROUTES.USERS_LIST },
                        { name: "Crear", href: ROUTES.USER_NEW, disabled: true },
                    ]}
                />
            </MenuPanel>
            <UserCreateForm />
        </Container>
    );
};

export default UserNewPage;
