// services/transaksiAPI.js
import axios from "axios";

// Endpoint Supabase (pastikan tidak ada spasi/karakter tak terlihat)
const API_URL = "https://vuwhqyacxviwmxlaaddo.supabase.co/rest/v1/transaksi";
const API_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1d2hxeWFjeHZpd214bGFhZGRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk2MTQ3MTgsImV4cCI6MjA2NTE5MDcxOH0.bZPhAzDh06qpf6CzTybIhl_j0v5QdXlQ3y5lqu6Xjdw";

// Header otorisasi
const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
};

// Objek transaksiAPI yang bisa digunakan di halaman lain
export const transaksiAPI = {
  // Menyimpan transaksi baru
  async createTransaski(data) {
    try {
      const response = await axios.post(API_URL, data, { headers });
      return response.data;
    } catch (err) {
      console.error("Create Transaksi Error:", err.response?.data || err.message);
      throw err;
    }
  },

  // (Opsional) Mengambil daftar transaksi
  async fetchTransaksi() {
    try {
      const response = await axios.get(API_URL, { headers });
      return response.data;
    } catch (err) {
      console.error("Fetch Transaksi Error:", err.response?.data || err.message);
      throw err;
    }
  },
};

// // services/transaksiAPI.js
// import axios from "axios";

// const API_URL = "https://vuwhqyacxviwmxlaaddo.supabase.co/rest/v1/transaksi";
// const API_KEY =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1d2hxeWFjeHZpd214bGFhZGRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk2MTQ3MTgsImV4cCI6MjA2NTE5MDcxOH0.bZPhAzDh06qpf6CzTybIhl_j0v5QdXlQ3y5lqu6Xjdw";

// const headers = {
//   apikey: API_KEY,
//   Authorization: `Bearer ${API_KEY}`,
//   "Content-Type": "application/json",
// };

// export const transaksiAPI = {
//   async createTransaski(data) {
//     try {
//       const response = await axios.post(API_URL, data, { headers });
//       return response.data;
//     } catch (err) {
//       console.error("Create Transaksi Error:", err.response?.data || err.message);
//       throw err;
//     }
//   },
// };
