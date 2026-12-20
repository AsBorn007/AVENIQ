import axios from "axios";

// API create
const api = axios.create({
  baseURL: "https://dummyjson.com/",
  timeout: 10000,
});

// Get Products
const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get Product by ID
const getProductID = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get Categories (No ID needed)
const getCategories = async () => {
  try {
    const response = await api.get("/products/categories/?limit=8");
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get Products by Category (Needs category name)
const getProductsByCategory = async (categoryName) => {
  try {
    const response = await api.get(`/products/category/${categoryName}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export { getProducts, getProductID, getCategories, getProductsByCategory };