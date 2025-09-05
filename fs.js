const fs = require('fs')
//create text file
//1.writeFile()//2.writeFileSync()
const fileName ='demo.txt';
fs.writeFile(fileName,'Hello ,this ia kondu',(err)=>{
    if(err)throw err;
    console.log('file write successfully')
});
fs.writeFileSync('demo1.txt','hello this creating file using filesync')
console.log('file write')
//read file
//1.readFile() //2.readFileSync()
function readFile(){
    fs.readFile(fileName,'utf-8',(err,data)=>{
        if(err) throw err;
        console.log(data)
    }
)};
const data=fs.readFileSync('demo1.txt','utf-8');
console.log(data);
readFile();
//update new content
fs.appendFile(fileName,'\nthe new name kondammal\n hello Welcome',(err)=>{
    if(err) throw err;
    console.log("append successfully")
});
//delete file
fs.unlink(fileName,(err)=>{
    if(err) throw err;
    console.log('deleted successfully')
});

