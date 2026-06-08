import { useState } from "react";

type Comment={

id:number

text:string

}

export default function CommentBox(){

const [comment,setComment]=
useState("");

const [comments,setComments]=
useState<Comment[]>([]);

function addComment(){

if(comment.trim()===""){

return

}

const newComment={

id:Date.now(),

text:comment

}

setComments([

...comments,

newComment

])

setComment("")

}

function deleteComment(

id:number

){

setComments(

comments.filter(

comment=>comment.id!==id

)

)

}

return(

<div
style={{

marginTop:"20px",

border:"1px solid #ddd",

padding:"15px",

borderRadius:"8px"

}}
>

<h3>

Comments

</h3>

<div
style={{

display:"flex",

gap:"10px"

}}
>

<input

type="text"

placeholder="Write a comment..."

value={comment}

onChange={(e)=>

setComment(
e.target.value
)

}

style={{

flex:1,

padding:"10px"

}}

/>

<button

onClick={addComment}

>

Post

</button>

</div>

<div
style={{

marginTop:"15px"

}}
>

{

comments.length===0

?

<p>

No comments yet

</p>

:

comments.map(item=>(

<div

key={item.id}

style={{

display:"flex",

justifyContent:
"space-between",

padding:"10px",

borderBottom:
"1px solid #eee"

}}
>

<span>

{item.text}

</span>

<button

onClick={()=>deleteComment(
item.id
)}

>

Delete

</button>

</div>

))

}

</div>

</div>

)

}