import { Router } from "express";
import { createRental, updateRental, returnRental } from "../controllers/rentals.ts";

const router = Router();

router.post("/", createRental);
router.patch("/:id", updateRental);
router.post("/:id/return", returnRental);

export default router;
