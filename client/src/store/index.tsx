import { UserStore } from '@/store/users/UserStore';
export const userStore = new UserStore();

import React, { type ReactNode } from 'react';

interface UserStoreContextProps {
  userStore: UserStore
}
export const UserStoreContext = React.createContext<UserStoreContextProps>({ userStore });

interface StoreProviderProps {
  children: ReactNode;
}

export const StoreProvider: React.FC<StoreProviderProps> = ({ children }) => {
  return (
    <UserStoreContext.Provider
      value={{ userStore }} >
      {children}
    </UserStoreContext.Provider>
  );
};