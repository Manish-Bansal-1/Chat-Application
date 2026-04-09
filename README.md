# Real-Time React Chat Application

A high-performance, real-time messaging application built with React, Socket.IO, and Material-UI. This application allows users to join isolated chat rooms and communicate instantly securely.

## 🚀 Technologies Used
* **Frontend:** React (Vite), Material-UI (MUI), Socket.IO Client
* **Backend:** Node.js, Express, Socket.IO Server, CORS

## ✨ Features
* **Real-time Communication:** Instantly send and receive messages with practically zero latency using WebSockets via Socket.IO.
* **Isolated Chat Rooms:** Users can securely join specific room identifiers. Messages are broadcasted exclusively to users within the same room.
* **Modern UI:** A clean, responsive, and beautifully structured interface crafted using Material-UI components.
* **Clean Architecture:** Fully dedicated separation of frontend UI logic and backend WebSocket routing.

## 🛠️ Project Structure
* `/client` - The frontend React application housing the UI components and socket logic.
* `/server` - The Node.js Express server acting as the central WebSocket hub.

## 💻 Running Locally

### 1. Start the Server
Navigate to the server directory and run the Node application.
```bash
cd server
npm install
node app.js
# Or use nodemon: nodemon app.js
```
*The backend server will run on `http://localhost:3000`*

### 2. Start the Client UI
Open a new, separate terminal, navigate to the client directory, and launch the Vite development server.
```bash
cd client
npm install
npm run dev
```
*The frontend will be instantly accessible at `http://localhost:5173`*

## 📝 Usage Guide
1. Launch the app and open up two different browser windows to `http://localhost:5173`.
2. Type identical Room Names in the top input box of both windows (e.g., "secret-base") and click **Join Room**.
3. Type a message in the bottom input box on either browser and hit **Send**.
4. The message will seamlessly appear in both browsers simultaneously!
