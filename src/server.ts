import "dotenv/config"
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import { prisma } from "./lib/prisma.ts"

const app = express();

const PORT = process.env.PORT || 8000;

app.use(helmet());
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.json({
            status: "success",
            message: "Server is healthy"
        })
    } catch (error) {
        res.status(503).json({
            status: "error",
            message: "database disconnected"
        })
    }
})


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT} `);
})