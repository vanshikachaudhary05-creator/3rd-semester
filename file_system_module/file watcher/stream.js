import fs from ("fs")
const realStream=fs.createReadStream("intro.txt")
readStream.on("data",(chunk)=>{
    console.log("data received")
    console.log("data",chunk);
})
const writeStream=fs.createWriteStream("output.txt")
