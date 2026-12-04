const fs = require('fs');

// fs.writeFile("./student.txt", "Hello Veer!!!", (err)=>{
//     if (err) {
//         console.log(err);
//     }
// })

// fs.readFile("./student.txt", (err,data)=>{
//     if (err) {
//         console.log(err);
        
//     }else{
//         console.log(data.toString());
        
//     }
// })

// fs.appendFile("./student.txt", "\n How are you", (err)=>{
//     if (err) {
//         console.log(err);
        
//     }
// })/

// fs.unlink("./student.txt", (err)=>{
//     if (err) {
//         console.log(err);
        
//     }
// })


// fs.mkdir("StudentData", (err)=>{
//     if (err) {
//         console.log(err);
        
//     }
// })

fs.rmdir("StudentData", (err)=>{
    if (err) {
        console.log(err);
        
    }
})