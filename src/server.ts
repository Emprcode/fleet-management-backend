import "dotenv/config"
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import { prisma } from "./lib/prisma.ts"
import type { Request, Response, NextFunction } from "express";
import rentals from "./routes/rentals.ts"
import fleet from "./routes/fleet.ts"

const app = express();

const PORT = process.env.PORT || 8000;

// Middleware
app.use(helmet());
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use("/api/fleet", express.json({ limit: "450kb" }));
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

app.use("/api/fleet", fleet)
app.use("/api/rentals", rentals)

app.use((
    err: { status?: number; message?: string },
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (res.headersSent) {
        return next(err);
    }

    if (req.path.startsWith("/api/rentals") && "code" in err) {
        if (err.code === "P2002") return res.status(409).json({ message: "Car is already rented." });
        if (err.code === "P2003") return res.status(404).json({ message: "Car not found." });
        if (err.code === "P2025") return res.status(409).json({ message: "Rental is no longer active." });
    }

    console.error(err);

    const status = err.status || 500;

    return res.status(status).json({
        success: false,
        message: status >= 500
            ? "Internal server error"
            : err.message || "Invalid request"
    });
});

export const server = app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT} `);
})
