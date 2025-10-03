import type { User } from "@/services/UserService"
import styles from './UserProfileInfo.module.css'
import defaultAvatar from '@/ui/avatardefault_92824.svg'
import goBackBtn from '@/ui/back-buttons-multimedia-svgrepo-com.svg';
import { Link } from "react-router-dom";

interface UserProfileInfoProps {
    user: User;
}

export const UserProfileInfo: React.FC<UserProfileInfoProps> = ({ user }) => {
    return (
        <section className={styles.user_container}>
            <Link className={styles.go_back_btn} to={`/users`}>
                <img className={styles.go_back_btn} src={goBackBtn} />
            </Link>
            <img className={styles.user_avatar} src={defaultAvatar} />
            <div className={styles.userInfo_container}>
                <h2>{user.name}</h2>
                <h3 className={styles.user_email}>Email: {user.email}</h3>
                {user.group &&
                    <h3>Группа: {user.group.name}</h3>
                }
                <p>Привет! 👋
                    Это мой профиль, но я пока не рассказал о себе.
                    А ведь у меня есть чем поделиться: интересы, идеи, опыт…
                    Скоро обязательно заполню это поле — а пока рад знакомству! </p>
            </div>
        </section>
    )
}