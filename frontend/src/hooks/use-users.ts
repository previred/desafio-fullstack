
import { useContext } from "react";
import { UserContext } from "../contexts/users-context";

export default function useUsers() {

    const context = useContext(UserContext)

    if (context === undefined || context === null)
        throw new Error('useUsers must be used within a UsersProvider')

    return context

}