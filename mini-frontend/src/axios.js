import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,   // load from env
  withCredentials: true,
});

export default api;
