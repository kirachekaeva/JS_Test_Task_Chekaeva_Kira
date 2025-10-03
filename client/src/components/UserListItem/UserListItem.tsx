import React, { useContext, useState } from "react"
import styles from "./UserListItem.module.css"
import type { User } from "@/store/users/types"
import changeSvg from '@/ui/edit-2-svgrepo-com (1).svg'
import { UserStoreContext } from "@/store"
import { observer } from "mobx-react-lite"
import type { Group } from "@/services/UserService"
import { useNavigate } from "react-router-dom"

interface UserListItemProps {
    user: User
    groups: Group[]
}

export const UserListItem: React.FC<UserListItemProps> = observer(({ user, groups }) => {
    const { userStore } = useContext(UserStoreContext)
    const [isChanging, setIsChanging] = useState<Boolean>(false);
    const [userName, setUserName] = useState(user.name);
    const [userEmail, setUserEmail] = useState(user.email);
    const [userGroup, setUserGroup] = useState(user.group ? user.group.id : '2');
    const navigate = useNavigate();

    const handleChange = async () => {
        await userStore.updateUser(Number(user.id), { name: userName, email: userEmail, groupId: Number(userGroup) });
        setIsChanging(false);
    }
    return (
        <div>
            {!isChanging ?
                    <section className={styles.user_container} onClick={() => navigate(`/users/${user.id}`)}>
                        <div className={styles.userInfo_container}>
                            <h2 className={styles.user_name}>
                                {user.name}
                            </h2>
                            <h3 className={styles.user_email}>
                                {user.email}
                            </h3>
                            {user.group ?
                                <h3 className={styles.user_group}>
                                    Группа: {user.group.name}
                                </h3>
                                :
                                <></>}
                        </div>
                        <button className={`${styles.change_userInfo_button} text-16-reg`}
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsChanging(true);
                            }}>
                            <p>Редактировать</p>
                            <img className={styles.change_img} src={changeSvg} />
                        </button>

                    </section>
                :

                <section className={styles.user_container}>
                    <div className={styles.userInfo_container}>
                        <input
                            className={`${styles.user_input} text-30-reg`}
                            type='text'
                            placeholder="Имя пользователя"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                        />
                        <input
                            className={`${styles.user_input} text-16-reg`}
                            type='text'
                            placeholder="Электронная почта"
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                        />
                        <select
                            className={`${styles.user_input} text-16-reg`}
                            value={userGroup}
                            onChange={(e) => setUserGroup(e.target.value)}
                        >
                            {groups.map((group) =>
                                <option value={group.id}>
                                    {group.name}
                                </option>)}
                        </select>
                    </div>
                    <button className={`${styles.change_userInfo_button} text-16-reg`} onClick={handleChange}>
                        <p>Сохранить изменения</p>
                    </button>

                </section>

            }
        </div>
    )

});