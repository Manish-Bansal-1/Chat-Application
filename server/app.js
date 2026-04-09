import {Server} from "socket.io";
import express from "express";
import {createServer} from "http";
import cors from "cors";

const app = express();

const server = createServer(app);
const io = new Server(server , {
    cors : {
        origin : "http://localhost:5173",
        methods : ["GET" , "POST"],
        credentials : true  
    }
});

app.use(cors());

app.get("/" , (req,res) => {
    res.send("hello");
}) 

io.on("connection" , (socket) => {
    console.log("A user connected" , socket.id);

    // Listen for incoming messages from this client
    socket.on("message", ({ room, message }) => {
        console.log("Received message:", message, "in room:", room);
        // Broadcast the message to the specific room
        io.to(room).emit("receive-message", message);
    });

    socket.on("join-room" , (room) => {
        console.log("User joined room", room);
        socket.join(room);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);
    });
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});
