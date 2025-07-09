import { useEffect, useState } from "react";

export default function Keranjang() {
  const [keranjang, setKeranjang] = useState([]);
  const [customer, setCustomer] = useState({
    nama: "",
    email: "",
    alamat: "",
  });
  const [success, setSuccess] = useState("");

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
    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Transaksi:", { customer, keranjang, totalHarga });
    setSuccess("Transaksi berhasil! Terima kasih sudah berbelanja.");
    setCustomer({ nama: "", email: "", alamat: "" });
    setKeranjang([]);
    localStorage.removeItem("keranjang");
  };

  return (
    <div className="min-h-screen bg-[#fff4ed] p-6 pt-28 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-pink-500 mb-6">Keranjang Saya</h1>

      {keranjang.length === 0 ? (
        <p className="text-gray-500 text-center">Keranjang kamu kosong 😢</p>
      ) : (
        <>
          {keranjang.map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white rounded-xl p-4 shadow-md mb-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-contain rounded-lg mr-4"
              />
              <div className="flex-grow">
                <h2 className="text-lg font-semibold text-pink-600">{item.name}</h2>
                <p className="text-sm text-gray-500">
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

          <div className="text-right border-t pt-6 mt-6">
            <p className="text-lg font-semibold text-pink-600">
              Total: Rp {totalHarga.toLocaleString()}
            </p>
          </div>

          {/* Form Transaksi */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 bg-white p-6 rounded-2xl shadow-md space-y-4"
          >
            <h3 className="text-xl font-semibold text-gray-700">Data Pembeli</h3>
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
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full"
            >
              Bayar Sekarang
            </button>
          </form>

          {success && (
            <div className="mt-6 p-4 bg-green-100 text-green-700 rounded-xl text-center font-semibold">
              {success}
            </div>
          )}
        </>
      )}
    </div>
  );
}
