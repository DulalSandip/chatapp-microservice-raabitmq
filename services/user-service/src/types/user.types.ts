export interface User {
  id: string;
  email: string;
  displayName: string;
}

export interface createUserInput {
  email: string;
  displayName: string;
}
