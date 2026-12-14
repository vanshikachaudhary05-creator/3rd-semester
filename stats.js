import fs from 'fs'
fs.stat("notes.txt",(err,stats)=>{
    if(err){
        console.log(err);
        return ;
    }
    console.log("Information of [notes.txt]",stats);
    console.log("size of the file:",stats.size);
    console.log("creation time of the file:",stats.birthtime.toISOString().split("T")[0]);
    
    console.log("last modified time of the file:",stats.mtime.toISOString());
    console.log("access time of the file:",stats.atime.toISOString());
    console.log("change time of the file:",stats.ctime.toISOString());
    console.log("is file:",stats.isFile());
    
});
