//importing the env file
import dotenv from "dotenv";
import { connectDB } from "./db/index.js";

import app from "./app.js";
//configure to search for the env file in the dir
dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 3000;

console.log("here new backend project has started");

connectDB()
  .then((result) => {
    app.listen(PORT, () => {
      console.log(`Example app listening on port http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });
