import fs from "fs";
function sizeChecker(filename) {
const stats = fs.statSync(filename);
const limit =2*1024*1024; // 2MB
// check a file size
if(stats.size>limit){
    console.log("File should be less than 2MB");
}
else{
    console.log("File has been sunmitted successfully");
}
}
sizeChecker("notes.txt");
const 



