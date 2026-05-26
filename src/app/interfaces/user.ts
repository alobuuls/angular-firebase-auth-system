export interface User {
  email: string;
  password: string;
}

export interface IUserData {
  fullname?: string;
  email: string;
  phone?: number | null;
}
