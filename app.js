// const http = require("http");
// // const {join}=require('path');
// // const {json} =require('stream/consumers');

// const server = http.createServer((req, res) => {
//   const data = { name: "kondu" };
//   if (req.url === "/") {
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.write("<html>");
//     res.write("<head><title>Node js</title></head>");
//     res.write("<body><h1>Home page</h1></body>");
//     res.write("</html>");
//     res.end();
//   } else if (req.url === "/about") {
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.write("<html>");
//     res.write("<head><title>Node js</title></head>");
//     res.write("<body><h1>About page</h1></body>");
//     res.write("</html>");
//     res.end();
//   } else if (req.url === "/contact") {
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.write("<html>");
//     res.write("<head><title>Node js</title></head>");
//     res.write("<body><h1>contact  page</h1></body>");
//     res.write("</html>");
//         res.end();}
//   else {
//     res.writeHead(404, { 'Content-Type' : 'text/html' });
//     res.end('<h1>Page not found</h1>');
//   }
// }); //request event listener

// //create another server
// const server2 = http.createServer((req,res)=>{
//  res.writeHead(200, { "Content-Type": "text/plain" });
    
//     res.end('hello server');
// })
// //to start server and tell server in port it should run
// server.listen(4000, () => {
//   console.log("server running a http://localhost:4000");
// });
// server2.listen(4001,()=>{
//     console.log("Server running in http://localhost:4001")
// });
// url
const {URL}=require('url');
const myurl=new URL ("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5szpgfto9i_e&adgrpid=155259813593&hvpone=&hvptwo=&hvadid=674893540034&hvpos=&hvnetw=g&hvrand=5986670995920661921&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9181803&hvtargid=kwd-64107830&hydadcr=14452_2316413&gad_source=1");
console.log(myurl.protocol)
console.log(myurl.host)
console.log(myurl.pathname)
console.log(myurl.searchParams.get('th'));
// buffer - works with binary data
const buf1 = Buffer.from("hello Nodels")
const data=buf1.toString();
const data1 = buf1.toJSON();
console.log(buf1)
console.log(data)
console.log(data1)