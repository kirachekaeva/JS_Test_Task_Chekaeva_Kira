// @/components/AddUserForm/AddUserForm.tsx
import { useState } from "react";
import addButton from '@/ui/add-circle-svgrepo-com.svg';
import styles from './AddUserForm.module.css';
import type { Group } from "@/services/UserService";

interface AddUserFormProps {
    onSubmit: (userData: { name: string; email: string; groupId: number }) => void;
    groups: Group[];
}

export const AddUserForm: React.FC<AddUserFormProps> = ({ onSubmit, groups }) => {
    const [isOpenForm, setIsOpenForm] = useState(false);
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [userGroup, setUserGroup] = useState(groups.length ? String(groups[0].id) : '1');

    const handleSubmit = () => {
        if (!userName.trim() || !userEmail.trim()) {
            alert('Заполните имя и email');
            return;
        }
        onSubmit({
            name: userName.trim(),
            email: userEmail.trim(),
            groupId: Number(userGroup),
        });
        setUserName('');
        setUserEmail('');
        setUserGroup(groups.length ? String(groups[0].id) : '1');
        setIsOpenForm(false);
    };

    return (
        <section className={styles.add_user_section}>
            {!isOpenForm ? (
                    <img
                        src={addButton}
                        alt="Добавить пользователя"
                        className={styles.add_button}
                        onClick={() => setIsOpenForm(true)}
                    />
            ) : (
                <section className={styles.user_container}>
                    <div className={styles.userInfo_container}>
                        <input
                            className={`${styles.user_input} text-30-reg`}
                            type="text"
                            placeholder="Имя пользователя"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                        />
                        <input
                            className={`${styles.user_input} text-16-reg`}
                            type="email"
                            placeholder="Электронная почта"
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                        />
                        <select
                            className={`${styles.user_input} text-16-reg`}
                            value={userGroup}
                            onChange={(e) => setUserGroup(e.target.value)}
                        >
                            {groups.map((group) => (
                                <option key={group.id} value={group.id}>
                                    {group.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className={styles.form_buttons}>
                        <button
                            className={`${styles.change_userInfo_button} text-16-reg`}
                            onClick={handleSubmit}
                        >
                            Добавить пользователя
                        </button>
                        <button
                            className={`${styles.cancel_button} text-16-reg`}
                            onClick={() => setIsOpenForm(false)}
                        >
                            Отмена
                        </button>
                    </div>
                </section>
            )}
        </section>
    );
};