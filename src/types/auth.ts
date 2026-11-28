export interface ILogin {
  login: string;
  password: string;
}

export interface CurrentUser {
  id: string;
  userName: string;
  email: string | null;
  fullName: string;
  role: string;
  photoUrl: string | null;
}