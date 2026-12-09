import express from "express";

const router = express.Router();

import { formatearLyrics } from "../controllers/music.js";

router.post('/formatear-lyrics', formatearLyrics);

export default router;