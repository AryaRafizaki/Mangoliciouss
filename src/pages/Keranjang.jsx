import { useEffect, useState } from "react";
import { transaksiAPI } from "../services/transaksiAPI";

export default function Keranjang() {
  const [keranjang, setKeranjang] = useState([]);
  const [customer, setCustomer] = useState({ nama: "", email: "", alamat: "" });
  const [success, setSuccess] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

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
    try {
      const data = {
        nama: customer.nama,
        email: customer.email,
        alamat: customer.alamat,
        total: totalHarga,
        tanggal_pembelian: new Date().toISOString(),
      };
      await transaksiAPI.createTransaski(data);
      setSuccess("🎉 Transaksi berhasil! Terima kasih sudah berbelanja.");
      setErrorMsg("");
      setCustomer({ nama: "", email: "", alamat: "" });
      setKeranjang([]);
      localStorage.removeItem("keranjang");

      // Hilangkan notifikasi otomatis setelah 4 detik
      setTimeout(() => setSuccess(""), 4000);
    } catch (error) {
      setErrorMsg("❌ Gagal memproses transaksi.");
      setSuccess("");
    }
  };

  return (
    <div className="min-h-screen bg-[#fff4ed] px-4 pt-28 pb-16">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-pink-500 text-center">
          Keranjang Saya
        </h1>

        {/* Notifikasi */}
        {success && (
          <div className="p-4 bg-green-100 text-green-700 rounded-xl text-center font-semibold">
            {success}
          </div>
        )}
        {errorMsg && (
          <div className="p-4 bg-red-100 text-red-700 rounded-xl text-center font-semibold">
            {errorMsg}
          </div>
        )}

        {keranjang.length === 0 ? (
          <p className="text-gray-600 text-center">Keranjang kamu kosong 😢</p>
        ) : (
          <>
            {/* Section Produk */}
            <section className="bg-[#f9f8f7] border border-amber-100 rounded-xl p-4 divide-y divide-pink-100 shadow-sm">
              {keranjang.map((item) => (
                <div key={item.id} className="flex items-center py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain rounded-lg mr-4"
                  />
                  <div className="flex-grow">
                    <h2 className="text-lg font-semibold text-pink-600">{item.name}</h2>
                    <p className="text-sm text-gray-600">
                      Rp {item.price.toLocaleString()}
                    </p>
                    <div className="flex items-center mt-2 space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 bg-pink-200 text-white rounded-full"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 bg-pink-400 text-white rounded-full"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="font-medium text-gray-700">
                      Rp {(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      onClick={() => hapusItem(item.id)}
                      className="text-xs text-red-400 hover:text-red-600 mt-1"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </section>

            {/* Total Harga */}
            <div className="text-right">
              <p className="text-xl font-bold text-pink-600">
                Total: Rp {totalHarga.toLocaleString()}
              </p>
            </div>

            {/* Section Form */}
            <section className="bg-[#f9f8f7] border border-amber-100 rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">
                Data Pembeli
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="nama"
                  value={customer.nama}
                  onChange={handleChange}
                  placeholder="Nama Lengkap"
                  required
                  className="w-full p-3 rounded-xl border border-gray-300 bg-[#fbf8f7]"
                />
                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full p-3 rounded-xl border border-gray-300 bg-[#fbf8f7]"
                />
                <textarea
                  name="alamat"
                  value={customer.alamat}
                  onChange={handleChange}
                  placeholder="Alamat Pengiriman"
                  rows="3"
                  required
                  className="w-full p-3 rounded-xl border border-gray-300 bg-[#fbf8f7]"
                />
                <button
                  type="submit"
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full"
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
