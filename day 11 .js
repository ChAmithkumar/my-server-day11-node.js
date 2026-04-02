const name = "Arjun";
const date = new Date();

console.log("Name:", name);
console.log("Date:", date.toDateString());

const _ = require('lodash');
let arr = [1, 2, 3, 4, 5];
console.log(_.shuffle(arr)); //random shuffle

const chalk = require('chalk');

console.log(chalk.blue('Hello world!'));
console.log(chalk.red("Error message"));
console.log(chalk.green("Success!"));

const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });

    if (req.url === "/") {
        res.end("Welcome to My First Node.js Server");
    } else if (req.url === "/about") {
        res.end("About Page");
    } else if (req.url === "/contact") {
        res.end("Contact Page");
    } else {
        res.end("404 Page Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});