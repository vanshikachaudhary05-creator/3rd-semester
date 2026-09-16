import fs from 'fs';
setTimeout(() => {
    console.log("SetTimeout ");
})
fs.readFile("intro.txt", "utf-8", (err, data) => {
    console.log("File Read");
},0)
setTimeout(() => {
    console.log("set Timeout inside fs");
}
)
console.log("File data read completed");
process.nextTick(() => {
    console.log("Process Next Tick");
})


