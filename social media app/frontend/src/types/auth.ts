import { User } from "./user";

export interface AuthResponse {

token:string;

user:User;

}

export interface LoginInput {

email:string;

password:string;

}

export interface RegisterInput {

name:string;

email:string;

password:string;

}