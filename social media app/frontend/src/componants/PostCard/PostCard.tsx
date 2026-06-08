type Props={

username:string

content:string

}

export default function PostCard({

username,

content

}:Props){

return(

<div
style={{
border:"1px solid gray",
padding:"10px",
margin:"10px"
}}
>

<h3>

{username}

</h3>

<p>

{content}

</p>

</div>

)

}