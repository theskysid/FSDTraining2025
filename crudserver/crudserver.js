import http from "http";

const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@xmail.com"
    },
    {
        id: 2,
        name: "Jane Doe",
        email: "jane@xmail.com"
    },
    {
        id: 3,
        name: "Bob Smith",
        email: "bob@xmail.com"
    }
];

const server = http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true, message: "Hello I am at the homepage ..." }));
    } else if (req.url === "/users" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        console.log(users);
        res.end(JSON.stringify({ success: true, users }));
    } else if (req.url.startsWith("/users/") && req.method == "GET") {
        console.log("Search User");
        console.log("User ", id, "Found Successfully")
        res.end();
    } else if (req.url.startsWith("/createusers/") && req.method == "POST") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        })

        req.on("end", () => {
            const newUser = JSON.parse(body);
            newUser.id = users.length + 1;
            users.push(newUser);
            res.statusCode = 201;
            res.end(JSON.stringify(newUser) + " user created successfully");
        })

    } else if (req.url.startsWith("/users/") && req.method == "PUT") {
        console.log("Edit User");
        res.end("Edit User");
    }
    else if (req.url.startsWith("/users/") && req.method == "DELETE") {
        const id = url.split("/")[2];
        const userIndex = users.findIndex(u => u.id == id);
        if (userIndex == -1) {
            console.log(`User id ${id} not found`);
            return res.end(`User id ${id} not found`);
        }

        users.splice(userIndex, 1);
        console.log(` user id ${id} deleted successfully`);
        res.end(` user id ${id} deleted successfully`);
    } else {
        res.statusCode = 404;
        res.end("Error Page")
    }
});

try {
    server.listen(4000, () => {
        console.log("Server is listening on port 4000");
    });
} catch (error) {
    console.log("Error in starting server");
    console.log(error);
}
