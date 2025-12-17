import express from "express"
import cors from "cors";
import noteRoutes from "./Routes/noteRoutes.js";
import { connectionDB } from "./config/Db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port=process.env.PORT || 8000;


app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
}
));
app.use("/api/notes", noteRoutes);
connectionDB().then(()=>{
app.listen(port, () => {
    console.log(`server running in the port ${port}`);
}
);
});