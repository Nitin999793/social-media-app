import { useState } from "react";

export default function Login(){

const[email,setEmail]=
useState("");

const[password,setPassword]=
useState("");

function submit(){

console.log(
email,
password
)

}

return(

<div>

<h1>

Login

</h1>

<input

placeholder="email"

value={email}

onChange={(e)=>

setEmail(
e.target.value
)

}

/>

<input

placeholder="password"

type="password"

value={password}

onChange={(e)=>

setPassword(
e.target.value
)

}

/>

<button
onClick={submit}
>

Login

</button>

</div>

)

}