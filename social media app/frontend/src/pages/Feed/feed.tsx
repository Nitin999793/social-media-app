import Navbar from "../components/Navbar";

import PostCard from "../components/PostCard";

export default function Feed(){

const posts=[

{

id:1,

user:"John",

text:"Hello World"

},

{

id:2,

user:"Alex",

text:"My first post"

}

]

return(

<div>

<Navbar/>

<h1>

Feed

</h1>

{

posts.map(post=>(

<PostCard

key={post.id}

username={post.user}

content={post.text}

/>

))

}

</div>

)

}