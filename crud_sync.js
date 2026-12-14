const fs=require('fs')
fs.writeFileSync('notes.txt','This file is created using fs module in nodejs'   )
fs.readFileSync('notes.txt','Hello, this is a sample text file created using fs module in nodejs')    
const data=fs.readFileSync('notes.txt')  
console.log ("Read data:",data);
fs.appendFileSync("notes.txt","HELLO ECE-B")
