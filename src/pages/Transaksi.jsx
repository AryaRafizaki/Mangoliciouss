import React, { useState } from "react";

export default function Transaksi() {
  // Simulasi data keranjang
  const cartItems = [
    {
      id: 1,
      name: "Sepatu Bayi",
      price: 150000,
      quantity: 1,
      image: "/images/sepatu.jpg",
    },
    // Tambah item lain jika perlu
  ];

  const [customer, setCustomer] = useState({
    nama: "",
    email: "",
    alamat: "",
  });

  const [success, setSuccess] = useState("");

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulasi kirim data ke API atau Supabase
    console.log("Data Transaksi:", { customer, cartItems, total });
    setSuccess("Transaksi berhasil! Terima kasih sudah berbelanja.");
    setCustomer({ nama: "", email: "", alamat: "" });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-24 bg-white shadow-xl rounded-2xl">
      <h2 className="text-2xl font-bold text-pink-500 mb-6">Transaksi Pembelian</h2>

      {cartItems.map((item) => (
        <div key={item.id} className="flex items-center gap-4 mb-4 border-b pb-4">
          <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
          <div className="flex-1">
            <h4 className="font-semibold">{item.name}</h4>
            <p>Qty: {item.quantity}</p>
          </div>
          <div className="text-pink-500 font-bold">Rp. {item.price.toLocaleString()}</div>
        </div>
      ))}

      <div className="text-right text-xl font-semibold text-pink-600 mb-6">
        Total: Rp. {total.toLocaleString()}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 bg-pink-50 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold text-gray-700">Data Pembeli</h3>
        <input
          type="text"
          name="nama"
          value={customer.nama}
          onChange={handleChange}
          placeholder="Nama Lengkap"
          required
          className="w-full p-3 rounded-xl border border-gray-300"
        />
        <input
          type="email"
          name="email"
          value={customer.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="w-full p-3 rounded-xl border border-gray-300"
        />
        <textarea
          name="alamat"
          value={customer.alamat}
          onChange={handleChange}
          placeholder="Alamat Pengiriman"
          rows="3"
          required
          className="w-full p-3 rounded-xl border border-gray-300"
        />
        <button
          type="submit"
          className="bg-pink-400 hover:bg-pink-500 text-white font-bold py-3 px-6 rounded-full"
        >
          Bayar Sekarang
        </button>
      </form>

      {success && (
        <div className="mt-6 p-4 bg-green-100 text-green-700 rounded-xl text-center font-semibold">
          {success}
        </div>
      )}
    </div>
  );
}
