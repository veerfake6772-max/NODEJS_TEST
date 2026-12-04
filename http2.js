const http = require('http');
const server = http.createServer((req,res) =>{
   if (req.url = "/") {
    res.end("Home!")
   } else if(req.url="/about"){
    res.end("About!")
   }else if(req.url="/contact"){
    res.end("Contact!")
   }else{
    res.end("404 - Page not Found")
   }

    
})

server.listen(3000,()=>{
    console.log("Running...");
    
})