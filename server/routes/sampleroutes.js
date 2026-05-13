import express from "express";
import testServer from "../controllers/sampleController.js";

const router = express.Router();

router.get("/test", testServer);

export default router;