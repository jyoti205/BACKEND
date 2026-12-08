const fs = require('fs');

// fs.writeFile("hey.txt", "hey how are you?", function(err)
// fs.appendFile("hey.txt", "where are you going?", function(err){
//   if(err) console.error(err);
//   else console.log("done");
// })

// rename txt
fs.rename("hey.txt", "hello.txt", function(err) {
    if (err) console.error(err);
    else console.log("done");
});

fs.copyFile("hello.txt", "./copy2/copy.txt", function(err) {  
    if(err) console.error(err.message);
    else console.log("done");
})

fs.unlink("hello.txt", function(err) {
    if(err) console.error(err);
    else console.log("removed");
})

fs.rm("./copy", { recursive: true, force: true }, function (err) {
    if (err) console.error(err);
    else console.log("removed");
});


// HTTP

const http = require('http');

const server = http.createServer(function (req, res) {
    res.end("hello world")
})

server.listen(3000);