import axios from "axios";

const API_URL = "http://localhost:4001";

// กันอักขระพิเศษทำให้ Server error
const escapeRegex = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// ตัดช่องว่างเกินออกจากคำค้นหา
const toKeywords = (text) =>
  text.split(/\s+/).filter(Boolean).map(escapeRegex).join(" ");

export async function fetchTrips(searchText, signal) {
  const response = await axios.get(`${API_URL}/trips`, {
    params: { keywords: toKeywords(searchText) },
    signal,
  });
  return response.data.data;
}