// @/pages/UserListPage.tsx
import { observer } from 'mobx-react-lite';
import { useContext, useEffect, useState } from 'react';
import { UserStoreContext } from '@/store/index';
import { UserList } from '@/components/UserList/UserList';
import styles from './UserListPage.module.css';
import type { User } from '@/store/users/types';
import { PageHeader } from '@/components/PageHeader/PageHeader';
import { SortSelect } from '@/components/SortSelect/Sortselect';
import { AddUserForm } from '@/components/AddUserForm/AddUserForm';
import { Loader } from '@/components/Loader/Loader';

export const UserListPage = observer(() => {
  const { userStore } = useContext(UserStoreContext);
  const [sortField, setSortField] = useState<keyof Pick<User, 'name' | 'email' | 'group'>>('name');

  useEffect(() => {
    userStore.fetchUsers();
    userStore.fetchGroups();
  }, []);

  if (userStore.loading) return <Loader />;
  if (userStore.error) return <div className={styles.page_content}>Ошибка: {userStore.error}</div>;

  const handleAddUser = async (userData: { name: string; email: string; groupId: number }) => {
    try {
      await userStore.createUser(userData);
    } catch (err) {
      console.error('Ошибка при добавлении пользователя:', err);
      alert('Не удалось добавить пользователя');
    }
  };

  const sortedUsers = [...userStore.users].sort((a, b) => {
    if (sortField === 'group') {
      const aValue = a[sortField]?.name.toLowerCase() || '';
      const bValue = b[sortField]?.name.toLowerCase() || '';
      return aValue.localeCompare(bValue);
    }
    const aValue = a[sortField]?.toLowerCase() || '';
    const bValue = b[sortField]?.toLowerCase() || '';
    return aValue.localeCompare(bValue);
  });

  return (
    <>
      <PageHeader title="Список пользователей">
        <SortSelect value={sortField} onChange={setSortField} />
      </PageHeader>
      <main className={styles.page_content}>
        <AddUserForm onSubmit={handleAddUser} groups={userStore.groups} />
        <UserList users={sortedUsers} groups={userStore.groups} />
      </main>
    </>
  );
});