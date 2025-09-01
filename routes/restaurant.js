import express from "express";
import {
  createRestaurant,
  getRestaurants,
  updateRestaurant,
  deleteRestaurant,
} from "../controller/restaurantController.js";
const router = express.Router();

router.post("/", createRestaurant);
router.get("/get", getRestaurants);
router.put("/:id", updateRestaurant);
router.delete("/delete/:id", deleteRestaurant);

export default router;
