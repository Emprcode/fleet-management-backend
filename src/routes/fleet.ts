import { Router } from "express";
import { getfleet, postFleet, putFleet, removeFleet } from "../controllers/fleet.ts";

const router = Router()

router.get("/", getfleet)
router.post("/", postFleet)
router.put("/:id", putFleet)
router.delete("/:id", removeFleet)

export default router;