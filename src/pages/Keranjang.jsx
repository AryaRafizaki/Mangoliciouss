import { useEffect, useState } from "react";
import { transaksiAPI } from "../services/transaksiAPI";

export default function Keranjang() {
  const [keranjang, setKeranjang] = useState([]);
  const [customer, setCustomer] = useState({ nama: "", telepon: "", alamat: "" });
  const [success, setSuccess] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // PENTING: Ganti dengan nomor WhatsApp Anda (Wajib diawali 62)
  const NOMOR_WA_ADMIN = "628123456789"; 

  useEffect(() => {
    const saved = localStorage.getItem("keranjang");
    if (saved) {
      const data = JSON.parse(saved).map((item) => ({
        ...item,
        price: typeof item.price === "string"
          ? Number(item.price.replace(/[^0-9]/g, ""))
          : item.price,
      }));
      setKeranjang(data);
    }
  }, []);

  const updateQuantity = (id, delta) => {
    const updated = keranjang.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    setKeranjang(updated);
    localStorage.setItem("keranjang", JSON.stringify(updated));
  };

  const hapusItem = (id) => {
    const updated = keranjang.filter((item) => item.id !== id);
    setKeranjang(updated);
    localStorage.setItem("keranjang", JSON.stringify(updated));
  };

  const totalHarga = keranjang.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Siapkan format pesan
    const daftarProduk = keranjang
      .map((item) => `- ${item.name} (${item.quantity}x)`)
      .join("%0A");

    const teksPesan = `Halo Admin, saya ingin memesan:%0A%0A` +
      `*Daftar Pesanan:*%0A${daftarProduk}%0A%0A` +
      `*Total:* Rp ${totalHarga.toLocaleString()}%0A%0A` +
      `*Data Pengirim:*%0A` +
      `- Nama: ${customer.nama}%0A` +
      `- No. HP: ${customer.telepon}%0A` +
      `- Alamat: ${customer.alamat}`;

    const linkWA = `https://api.whatsapp.com/send?phone=${NOMOR_WA_ADMIN}&text=${teksPesan}`;

    // 2. BUKA DI TAB BARU SEGERA
    // Kita buka dulu agar tidak diblokir browser sebagai popup
    window.open(linkWA, "_blank");

    // 3. Simpan ke database di background
    try {
      const dataTransaksi = {
        nama: customer.nama,
        telepon: customer.telepon,
        alamat: customer.alamat,
        total: totalHarga,
        tanggal_pembelian: new Date().toISOString(),
      };
      
      await transaksiAPI.createTransaski(dataTransaksi);
      
      // Bersihkan data
      setSuccess("🎉 Pesanan dibuka di tab baru!");
      setCustomer({ nama: "", telepon: "", alamat: "" });
      setKeranjang([]);
      localStorage.removeItem("keranjang");
      
      setTimeout(() => setSuccess(""), 4000);
    } catch (error) {
      console.log("Gagal simpan database, tapi WA sudah terbuka.");
    }
  };

  return (
    <div className="min-h-screen bg-[#fff4ed] px-4 pt-28 pb-16">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-700 text-center">Keranjang Saya</h1>

        {success && (
          <div className="p-4 bg-green-100 text-green-700 rounded-xl text-center font-semibold">
            {success}
          </div>
        )}

        {keranjang.length === 0 ? (
          <p className="text-gray-600 text-center">Keranjang kamu kosong 😢</p>
        ) : (
          <>
            <section className="bg-[#f9f8f7] border border-amber-100 rounded-xl p-4 divide-y divide-pink-100 shadow-sm">
              {keranjang.map((item) => (
                <div key={item.id} className="flex items-center py-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-contain rounded-lg mr-4" />
                  <div className="flex-grow">
                    <h2 className="text-lg font-semibold text-orange-600">{item.name}</h2>
                    <p className="text-sm text-gray-600">Rp {item.price.toLocaleString()}</p>
                    <div className="flex items-center mt-2 space-x-2">
                      <button type="button" onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 bg-green-400 text-white rounded-full">-</button>
                      <span className="text-black font-medium">{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 bg-green-400 text-white rounded-full">+</button>
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="font-medium text-gray-700">Rp {(item.price * item.quantity).toLocaleString()}</p>
                    <button type="button" onClick={() => hapusItem(item.id)} className="text-xs text-red-600 underline">Hapus</button>
                  </div>
                </div>
              ))}
            </section>

            <div className="text-right">
              <p className="text-xl font-bold text-green-600">Total: Rp {totalHarga.toLocaleString()}</p>
            </div>

            <section className="bg-[#f9f8f7] border border-amber-100 rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Data Pembeli</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="nama"
                  value={customer.nama}
                  onChange={handleChange}
                  placeholder="Nama Lengkap"
                  required
                  className="w-full p-3 rounded-xl border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <input
                  type="tel"
                  name="telepon"
                  value={customer.telepon}
                  onChange={handleChange}
                  placeholder="Nomor Telepon"
                  required
                  className="w-full p-3 rounded-xl border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <textarea
                  name="alamat"
                  value={customer.alamat}
                  onChange={handleChange}
                  placeholder="Alamat Pengiriman"
                  rows="3"
                  required
                  className="w-full p-3 rounded-xl border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full transition-all"
                >
                  Bayar Sekarang
                </button>
              </form>
            </section>
          </>
        )}
      </div>
    </div>
  );
}