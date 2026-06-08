import notificationService
from "../services/notification";

export default function useNotification(){

async function notify(

title:string,

message:string

){

const allowed=

await notificationService
.requestPermission()

if(allowed){

notificationService
.showNotification(

title,

message

)

}

}

return{

notify

}

}