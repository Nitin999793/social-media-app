import {

useEffect,

useState

}

from "react";

type Post={

id:number

user:string

text:string

}

export default function useFetchPosts(){

const [posts,setPosts]=
useState<Post[]>([])

const [loading,setLoading]=
useState(true)

useEffect(()=>{

setTimeout(()=>{

setPosts([

{

id:1,

user:"John",

text:"Hello"

},

{

id:2,

user:"Alex",

text:"First post"

}

])

setLoading(false)

},1000)

},[])

return{

posts,

loading

}

}