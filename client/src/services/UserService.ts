import http from './http';

export interface Group {
  id: number;
  name: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  group: Group | null;
}

export interface CreateUserDto {
  name: string;
  email: string;
  groupId: number | null;
}

export interface UpdateUserDto extends CreateUserDto { }

export interface ListUsersParams {
  search?: string;
  sort?: 'name' | 'email' | 'group';
  order?: 'asc' | 'desc';
}

class UserService {
  static list(params: ListUsersParams = {}) {
    return http.get<User[]>('/users', { params }).then(res => res.data);
  }

  static getById(id: number) {
    return http.get<User>(`/users/${id}`).then(res => res.data);
  }

  static create(data: CreateUserDto) {
    return http.post<User>('/users', data).then(res => res.data);
  }

  static update(id: number, data: UpdateUserDto) {
    return http.put<User>(`/users/${id}`, data).then(res => res.data);
  }
}

export default UserService;