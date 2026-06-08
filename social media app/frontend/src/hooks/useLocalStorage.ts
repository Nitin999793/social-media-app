import {
useState
} from "react";

export default function useLocalStorage<T>(

key:string,

initial:T

){

const [value,setValue]=useState<T>(()=>{

const stored=

localStorage.getItem(key)

return stored

? JSON.parse(stored)

: initial

})

function updateValue(

newValue:T

){

setValue(newValue)

localStorage.setItem(

key,

JSON.stringify(newValue)

)

}

return [

value,

updateValue

] as const

}