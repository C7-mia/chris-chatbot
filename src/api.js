import axios from "axios";

const API_BASE = "http://127.0.0.1:5000";  // Flask API

export const getLatest = () => axios.get(`${API_BASE}/latest`);
export const getTrend = () => axios.get(`${API_BASE}/trend`);
export const getPrediction = () => axios.get(`${API_BASE}/predict`);
export const getFlows = (origin, asylum) =>
  axios.get(`${API_BASE}/flows`, { params: { origin, asylum } });
