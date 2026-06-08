import { User } from "./user";

export interface Message {

id:string;

text:string;

createdAt:string;

sender:User;

conversationId:string;

}
