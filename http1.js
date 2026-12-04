const http = require('http');
const server = http.createServer((req,res) =>{
    if (req.url === "/") {
        res.end("Welcome to Node.js Server")
    }else{
        res.end("404");
        
    }
    
})

server.listen(3000,()=>{
    console.log("Running...");
    
})