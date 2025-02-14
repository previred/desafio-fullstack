"use client";

import Container from "@/components/container";
import UserTable from "./ui/users/table";
import Title from "@/components/title";
import PrimaryButton from "@/components/primary-button";
import useUsers from "@/hooks/use-users";
import Breadcrumb from "@/components/breadcrumb";
import Link from "next/link";
import MenuPanel from "@/components/menu-panel";
import { ROUTES } from "@/common/constants/router.constant";

export default function Home() {
  const { users, getUsers, fetchUsersLoading, deleteUser } = useUsers();

  const actionButtons = (
    <div className="flex flex-row gap-3">
      <PrimaryButton
        onClick={getUsers}
        text="Listar"
        color="bg-gray-500"
        disabled={fetchUsersLoading}
      />
      <Link href={ROUTES.USER_NEW}>
        <PrimaryButton text="Crear" />
      </Link>
    </div>
  );

  return (
    <Container>
      <Title>Mantenedor de usuarios</Title>
      <MenuPanel>
        <Breadcrumb links={[{ name: "Usuarios", href: ROUTES.USERS_LIST }]} />
        {actionButtons}
      </MenuPanel>
      <UserTable users={users} loading={fetchUsersLoading} deleteUser={deleteUser} />
    </Container>
  );
}
