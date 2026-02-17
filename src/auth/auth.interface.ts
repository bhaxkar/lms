import { Role } from '@prisma/client';

export interface IAuthUserResponse {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface ILoginResponse {
  accessToken: string;
}
