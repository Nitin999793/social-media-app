type LoaderProps={

text?:string

}

export default function Loader({

text="Loading..."

}:LoaderProps){

return(

<div
style={{

display:"flex",

flexDirection:"column",

justifyContent:"center",

alignItems:"center",

padding:"40px",

gap:"15px"

}}
>

<div
style={{

width:"45px",

height:"45px",

border:"5px solid #ddd",

borderTop:"5px solid black",

borderRadius:"50%",

animation:"spin 1s linear infinite"

}}
/>

<p>

{text}

</p>

<style>

{`

@keyframes spin{

0%{

transform:rotate(0deg);

}

100%{

transform:rotate(360deg);

}

}

`}

</style>

</div>

)

}