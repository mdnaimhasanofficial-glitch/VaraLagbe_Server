import dotenv from "dotenv";
import http from 'node:http'
dotenv.config();

import app from "./app.js";

const PORT = process.env.PORT;

const start = async () => {
    const server = http.createServer(app)
  server.listen(PORT, () => {
    console.log(`Your server is running on ${PORT}`);
  });
};

start().catch((error)=>{
    console.error(`server error`, error.message);
    process.exit(1)
})