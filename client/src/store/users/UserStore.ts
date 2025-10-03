// src/stores/UserStore.ts
import { makeAutoObservable, runInAction } from 'mobx';
import type { User, ListUsersParams, CreateUserDto, UpdateUserDto } from '@/store/users/types';
import UserService, { type Group } from '@/services/UserService';
import GroupService from '@/services/GroupService';

export class UserStore {
  users: User[] = [];
  groups: Group[] = [];
  selectedUser: User | null = null;
  loading: boolean = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  clearError = () => {
    this.error = null;
  };

  fetchUsers = async (params?: ListUsersParams): Promise<void> => {
    this.loading = true;
    this.error = null;

    try {
      const users = await UserService.list(params || {});
      console.log(users)
      runInAction(() => {
        this.users = users;
        this.loading = false;
      });
    } catch (err: any) {
      runInAction(() => {
        this.loading = false;
        this.error = err.message || 'Ошибка загрузки пользователей';
      });
    }
  };

  fetchGroups = async (): Promise<void> => {
    this.loading = true;
    this.error = null;

    try {
      const groups = await GroupService.list();
      console.log(groups)
      runInAction(() => {
        this.groups = groups;
        this.loading = false;
      });
    } catch (err: any) {
      runInAction(() => {
        this.loading = false;
        this.error = err.message || 'Ошибка загрузки групп';
      });
    }
  };

  fetchUserById = async (id: number): Promise<void> => {
    this.loading = true;
    this.error = null;

    try {
      const user = await UserService.getById(id);
      runInAction(() => {
        this.selectedUser = user;
        this.loading = false;
      });
    } catch (err: any) {
      runInAction(() => {
        this.loading = false;
        this.error = err.message || 'Пользователь не найден';
        this.selectedUser = null;
      });
    }
  };

  createUser = async (data: CreateUserDto): Promise<User | null> => {
    this.error = null;
    try {
      const newUser = await UserService.create(data);
      runInAction(() => {
        this.users.push(newUser);
      });
      return newUser;
    } catch (err: any) {
      runInAction(() => {
        this.error = err.message || 'Ошибка создания пользователя';
      });
      return null;
    }
  };

  updateUser = async (id: number, data: UpdateUserDto): Promise<User | null> => {
    this.error = null;
    try {
      const updatedUser = await UserService.update(id, data);
      runInAction(() => {
        const index = this.users.findIndex(u => u.id === id);
        if (index !== -1) {
          this.users[index] = updatedUser;
        }
        if (this.selectedUser?.id === id) {
          this.selectedUser = updatedUser;
        }
      });
      return updatedUser;
    } catch (err: any) {
      runInAction(() => {
        this.error = err.message || 'Ошибка обновления пользователя';
      });
      return null;
    }
  };
}