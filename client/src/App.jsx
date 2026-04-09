import React, { useEffect, useState, useMemo } from 'react';
import { io } from "socket.io-client";
import { Container, Typography, TextField, Button, Stack } from "@mui/material";

const App = () => {
 const socket = useMemo(() => io("http://localhost:3000"),[]);
  
 const [message , setMessage] = useState("");
 const [room , setRoom] = useState("");
 const [socketID , setSocketID] = useState("");
 const [messages , setMessages] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    socket.emit("message" , {message , room});
    setMessage("");
  };

  const joinRoom = (e) => {
    e.preventDefault();
    socket.emit("join-room" , room);
  };
 
  useEffect(() => {
    socket.on("connect" , () => {
      setSocketID(socket.id);
      console.log("connected" , socket.id);
    });

    socket.on("receive-message" , (data) => {
      console.log(data);
      setMessages((messages) => [...messages, data]);
    });

    socket.on("disconnect" , () => {
      console.log("disconnected", socket.id);
    });

    // Cleanup listeners so we don't duplicate them!
    return () => {
      socket.off("connect");
      socket.off("receive-message");
      socket.off("disconnect");
    };
  }, []);
    
  return (
    <Container maxWidth="sm">

      <Typography variant="h6" component="div" gutterBottom>
        Socket ID: {socketID}
      </Typography>

      <form onSubmit={joinRoom} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <TextField value={room} onChange={(e) => setRoom(e.target.value)} id="outlined-basic" label="Room Name" variant="outlined" fullWidth />
        <Button type="submit" variant="contained" color="secondary">Join Room</Button>
      </form>

    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <TextField value={message} onChange={(e) => setMessage(e.target.value)} id="outlined-basic" label="Message" variant="outlined" fullWidth />
      <Button type="submit" variant="contained" color="primary">Send</Button>
    </form>

    <Stack spacing={1}>
      {messages.map((msg, index) => (
        <Typography key={index} variant="h6" component="div" gutterBottom>{msg}</Typography>
      ))}
    </Stack>
    </Container>
  );
};

export default App;