const fs=require('fs')

fs.writeFile("notes.txt","FS module started",(err)=>{
    if(err){
        console.log("Error in writing file",err)
    }
    else{
        console.log("File written successfully")
    }
});
fs.readFile("notes.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err);
        return 
    }
    console.log(data);
})
fs.appendFile("notes.txt","This is appended text",(err)=>{
    (err)=>{
        console.log(err);
    }
    console.log("Data is appended successfully");
}
)
fs.rm("notes.txt",(err)=>{
    if(err){
        console.log(err);
    }
    console.log("File deleted successfully");
})