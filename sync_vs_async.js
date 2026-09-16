
console.log("=== Start of synchronous Code Execution ===");

for(let i=1;i<=10;i++){
    console.log(`$(i)`){
        console.log("===Synchronous Code Execution===");
        console.log("====Asynchronous Code Execution===");
    
    setTimeout(()=>{
        console.log("Hello World");
    },2000);
}
console.log(" ===Asynchronous Code Execution Ended ===");
}