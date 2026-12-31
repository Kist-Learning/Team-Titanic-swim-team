import fs from "fs";


// synchronous
// asynchronous


// read


// const final = fs.readFile("data/data.txt", "utf-8",(error,data)=>{
//     if (error){
//         console.log(error);
//     }else{
//         console.log(data)
//     }

// });



// write


fs.writeFileSync("data/data.txt", "This is written sync data");

const writtendatasync = fs.readFileSync("data/data.txt","utf-8")
console.log(writtendatasync)






fs.writeFile("data/data.txt", "This is written async data",
    (error,data)=>{
        console.log("File written success.")
    }
);


// update


fs.appendFileSync("data/note.txt", "This is written sync data");


fs.appendFile("data/note.txt", "This is written async data",()=>{});
// delete


// fs.rmSync("data/data.txt")