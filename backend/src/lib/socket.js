import { Server } from "socket.io";
import http from "http";
import express from "express";



const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: ["http://localhost:5173"],
    }
})

export function getReceiverSocketId(userId){ 
    return userSocketMap[userId]; //get the socket id of the user
}
//used to store online users
const userSocketMap = {}; //{userId: socketId}




io.on("connection", (socket) =>{
    console.log("A user connected", socket.id);
    const userId = socket.handshake.query.userId;
    if(userId){
        userSocketMap[userId] = socket.id;

    }
    //io.emit is used to send events to all the connected clients
    io.emit("getOnlineUsers", Object.keys(userSocketMap)); //send online users to all clients



    socket.on("disconnect", () =>{
        console.log("A user disconnected", socket.id);
        delete userSocketMap[userId]; //remove the user from the map
        io.emit("getOnlineUsers", Object.keys(userSocketMap)); //send to all users who all disconnected
        
        })
    
})

export {io, server, app}