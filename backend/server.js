import dotenv from "dotenv";

import app from "./src/app.js";
import connectDB from "./src/config/db.js";

dotenv.config();

const port = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.log("server error", error.messege);
  }
};
startServer();
