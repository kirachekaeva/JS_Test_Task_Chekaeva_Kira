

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


export interface ListUsersParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  groupId: number | null;
}
export interface UpdateUserDto extends CreateUserDto { }