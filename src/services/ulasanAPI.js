import axios from 'axios';

const API_URL = "https://vuwhqyacxviwmxlaaddo.supabase.co/rest/v1/ulasan"; // HATI-HATI: sebelumnya ada karakter tak terlihat
const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1d2hxeWFjeHZpd214bGFhZGRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk2MTQ3MTgsImV4cCI6MjA2NTE5MDcxOH0.bZPhAzDh06qpf6CzTybIhl_j0v5QdXlQ3y5lqu6Xjdw";

const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
};

export const ulasanAPI = {
  async fetchUlasan() {
    try {
      const response = await axios.get(API_URL, { headers });
      return response.data;
    } catch (err) {
      console.error("Fetch Ulasan Error:", err.response?.data || err.message);
      throw err;
    }
  },

  async createUlasan(data) {
    try {
      const response = await axios.post(API_URL, data, { headers });
      return response.data;
    } catch (err) {
      console.error("Create Ulasan Error:", err.response?.data || err.message);
      throw err;
    }
  },

  async deleteUlasan(id) {
    try {
      await axios.delete(`${API_URL}?id=eq.${id}`, { headers });
    } catch (err) {
      console.error("Delete Ulasan Error:", err.response?.data || err.message);
      throw err;
    }
  },
};
