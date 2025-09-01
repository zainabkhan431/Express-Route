import mongoose from "mongoose";
const restaurantSchema = new mongoose.Schema({
  name: String,
  category: String,
  location: String,
  rating: Number,
  isOpen: Boolean,
});
export const Restaurant = mongoose.model("Restaurant", restaurantSchema);
