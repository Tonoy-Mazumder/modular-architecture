import express from "express";
import cors from "cors";
import userRouter from './routes/user.route.js'

const app = express();
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Server is running");
})

app.use('/api/users',userRouter)

export default app