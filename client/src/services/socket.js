import {io} from "socket.io-client";
//connect React to backend
const socket =io(import.meta.env.VITE_SOCKET_URL,{
    withCredentials:true,
    autoConnect : false
  
})

socket.on("connect", ()=>{
      console.log("Connected to server:",socket.id);
    });

    // check connection error
    socket.on("connect_error",(error)=>{
      console.log("Connection error:",error.message)
    })
  export default socket;