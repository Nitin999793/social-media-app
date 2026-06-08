import { useState } from "react";

export default function useAuth(){

const [user,setUser]=useState<string | null>(
localStorage.getItem("user")
)

function login(name:string){

localStorage.setItem(
"user",
name
)

setUser(name)

}

function logout(){

localStorage.removeItem(
"user"
)

setUser(null)

}

return{

user,

login,

logout,

isLoggedIn:!!user

}

}