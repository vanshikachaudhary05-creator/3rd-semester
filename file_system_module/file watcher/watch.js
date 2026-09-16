const fs=require('fs')
fs.watch("notes.txt",(eventType,filename)=>{
    console.log("event:",eventType)
    console.log("filename",filename)
})
setTimeout(()=>{
    watcher.close()
    console.log("File watching closed")
},5000)