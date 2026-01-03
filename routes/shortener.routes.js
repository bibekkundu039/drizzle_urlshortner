import { Router } from "express";
import {
  getUrlShortnerForm,
  postUrlShortner,
} from "../controllers/postshortener.controller.js";

const router = Router();

//HOme page
router.get("/", getUrlShortnerForm);

// create links
router.post("/", postUrlShortner);

export const shortnerRoutes = router;
