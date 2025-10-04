import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // make sure backend is running on 5000
});

export default api;
