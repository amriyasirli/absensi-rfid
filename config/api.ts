import axios, { AxiosInstance } from "axios";

// Buat instance Axios
const api: AxiosInstance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BASE_URL, // Ganti dengan URL API Anda
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

export default api;
