class NotificationService {

async requestPermission(){

if(!("Notification" in window)){

console.log(
"notifications not supported"
)

return false

}

const permission=

await Notification.requestPermission()

return permission==="granted"

}


showNotification(

title:string,

body:string

){

if(

Notification.permission
!=="granted"

){

return

}

new Notification(

title,

{

body,

icon:"/icons/icon-192.png"

}

)

}


scheduleNotification(

title:string,

body:string,

delay:number

){

setTimeout(()=>{

this.showNotification(

title,

body

)

},delay)

}

}

const notificationService=

new NotificationService()

export default notificationService