import { Restaurant } from "../models/Restaurant.js";

export const createRestaurant = async (req, res) => {
  await Restaurant.create(req.body);
  res.status(200).send("restaurant created succesfully");
};

export const getRestaurants = async (req, res) => {
  try {
    const restaurant = await Restaurant.find();
    res.status(200).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: err.message });
  }
};

export const updateRestaurant = async (req, res) => {
  await Restaurant.findByIdAndUpdate(req.params.id, req.body);

  res.status(200).send("Updated succesfully");
};

export const deleteRestaurant = async (req, res) => {
  await Restaurant.findByIdAndDelete(req.params.id);
  res.status(200).send("Post deleted successfully");
};
