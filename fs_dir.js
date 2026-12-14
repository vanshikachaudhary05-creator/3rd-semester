import fs from 'fs'
fs.mkdir("./myFolder1/myfolder2/myFolder3",(recursive:true),
    (err)=>{
        console.log(err);
        return 
    }
    console.log("Directory created successfully");
    fs.writeFile("./myFolder/script.txt","console.log('Hello World')",(err)=>{
        if(err){
            console.log(err);
            return 
        }
        console.log("File created successfully");
})
fs.readdir("./",(err,files)=>{
    if(err){
        console.log(err);
        return 
    }
    console.log("Files:",files);
})
})
