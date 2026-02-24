import http from "http";
import os, { platform } from "os";
const port = 5001;

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;
    if (url === "/" && method === "GET") {
        res.write("Welcome to the Home Page");
    } else if (url === "/contact" && method === "GET") {
        res.write("This is the Contact Page");
    } else if (url === "/system" && method === "GET") {
        console.log("/system route hit");
        const sysdata = {
            platform: os.platform(),
            Architecture: os.arch(),
            CPUs_length: os.cpus().length,
            TotalMemory: (os.totalmem() / 1024 ** 3).toFixed(2),
            FreeMemory: (os.freemem() / 1024 ** 3).toFixed(2),
            Uptime: os.uptime(),
        }
        res.write(JSON.stringify(sysdata));

    } else if (url === "/viewdata" && method === "GET") {
        res.write("view data");
    } else {
        res.write("404 Page Not Found");
    }
    res.end();
})

server.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
