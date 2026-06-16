import express from "express"
import { getAllUserUrls, updateUserAvatar } from "../controller/user.controller.js"
import { authMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

router.post("/urls",authMiddleware, getAllUserUrls)
router.patch("/avatar",authMiddleware, updateUserAvatar)

export default router