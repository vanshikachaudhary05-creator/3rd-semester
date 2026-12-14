import fs from'fs/promise'
 async function readFileContent(filename){
    const data=await fs.readFile(filename,'utf-8')
    console.log(data);
 }
 async function writeFileContent(filename,content){
    await fs.writeFile(filename,content)
 }
 writeFileMethod("notes.txt","Hello World")
