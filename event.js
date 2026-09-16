function signup() {
    console.log ("Welcome")
    sendConfirmationEmail();
    sendNotification();
}
function   sendConfirmationEmail() {
     console.log("Email send");
}
function sendNotification() {
    console.log("Notification send");
}
signup();
import eventEmitter from 'node events';
const emitter = new eventEmitter();
emitter.on("orderPlaced", (data) => {
    console.log("Order Placed,order name");
    
})
emitter.emit("orderPlaced",()=>{
console.log("inventory updated");
})
emitter.on("orderPlaced")


