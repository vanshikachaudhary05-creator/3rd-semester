// import http from "http"
// // common js-const
// // es module-import
// const server =http.createServer(()=>{
// console.log("Hello")
// res.end("Welcome from server")
// })

//     const Port=3000
   
//     const ADDRESS="127.0.0.1"
//      server.listen(Port,Address,()=>{
//     console.log("Server is running...");
// })
// ✅ Use CommonJS require for http
// const http = require("http");

// const server = http.createServer((req, res) => {
//   console.log("Hello");
  
//   res.writeHead(200,{
//     "Content-Type":text/plain"
//     "custom-header":"Hello"
//   })
//   const order={
//     orderId:123,
//     oredername:"iphone"
//   }
//   res.end(JSON.stringify(order))
 
// })

// const PORT = 3000;
// const ADDRESS = "127.0.0.1";

// // ✅ Make sure variable names match exactly
// server.listen(PORT, ADDRESS, () => {
//   console.log("Server is running...");
// });
import http from 'http'; //ES6 module import
const server= http.createServer((req, res)=>{
    console.log("Hello World")
    // res.statusCode= 404;
    // res.setHeader('Content-Type', 'text/plain');
res.writeHead(200, {
    "Content-Type": "text/plain",
    "custom-header": "Hello World   "
})
// const order= {
//     "orderId": 123,
//     "ordername": "Iphone"
// };
// res.end(JSON.stringify(order));
fs.readfile("page_not_found.html","utf8",(arr,data)=>{
console.log("file data read completed");
res.end(data);
});
})


const PORT= 3000;
const ADDRESS= "127.0.0.1"
server.listen(PORT, ADDRESS, ()=>{
console.log('Server is running...');


});
