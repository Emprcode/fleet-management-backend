import { Router } from "express";
import { getfleet, postFleet } from "../controllers/fleet.ts";

const router = Router()

router.get("/", getfleet)
router.post("/", postFleet)

export default router;