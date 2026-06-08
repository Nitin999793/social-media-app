import { User } from "./user";

export interface Post {

id:string;

text:string;

image?:string;

createdAt:string;

likesCount:number;

author:User;

}