export interface UserDto {
  id: string;
  email: string;
  displayName: string;
}

export interface UserResponse {
  data: UserDto;
}

export interface UserListResponse {
  data: UserDto[];
}

export interface CreateUserPayload {
  email: string;
  displayName: string;
}

export interface SearchUserParams {
  query: string;
  limit?: number;
  exclude?: string[];
}

export interface JWTPayload {
  sub: string; //userId
  email: string;
}
