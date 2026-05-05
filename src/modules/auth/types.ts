import z from "zod";
import { signupSchema, loginSchema, updateProfileSchema } from "./schema";

export interface LoginUserData {
  loginUser: {
    token: string;
    message: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
      avatar?: string;
    };
  };
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export type TSignupForm = z.infer<typeof signupSchema>;
export type TLoginUser = z.infer<typeof loginSchema>;
export type TUpdateUser = z.infer<typeof updateProfileSchema>;
