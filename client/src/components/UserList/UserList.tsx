import type { User } from "@/store/users/types"
import styles from "./UserList.module.css"
import { UserListItem } from "../UserListItem/UserListItem"
import { observer } from "mobx-react-lite"
import type { Group } from "@/services/UserService"

interface UserListProps {
    users: User[]
    groups: Group[]
}

export const UserList: React.FC<UserListProps> = observer(({ users, groups }) => {
    return (
        <section className={styles.user_list_container}>
            {users.map(user => (
                <UserListItem user={user} groups={groups} />
            ))}
        </section>
    )

})