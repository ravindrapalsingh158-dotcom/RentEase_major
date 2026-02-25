import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
    getTenantRoomDetails
} from "../controllers/tenant.controller.js";

const router = Router();


router.route("/room-details").get(verifyJWT, getTenantRoomDetails);

export default router;