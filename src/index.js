import express from 'express';

const app = express();
const PORT = 3000;

/* 
    express calls this below function whenever a new request comes
    assuming i hit a url form my browser localhost:3000/home then
    the first part of url is the socket address like localhost:3000 and other is route like /home
*/
app.get('/home', (req, res) => {
    console.log("New incoming request");
    res.send("Hello world !");
    console.log(req);
    console.log(res);
});
app.listen(PORT, () => {
    console.log("Server is listening on", PORT);
});

// console.log(express);
// console.log(app);