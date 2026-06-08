import jwt from "jsonwebtoken";

export default function auth(

token:string

){

try{

return jwt.verify(

token,

process.env.JWT_SECRET!

)

}

catch{

return null

}

}