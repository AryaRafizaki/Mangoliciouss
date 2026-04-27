import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import products from "../data/products.json";

export default function Shop() {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [filtered, setFiltered] = useState(products);
  const [quote, setQuote] = useState("");
  const [produkDitambahkan, setProdukDitambahkan] = useState(null); // 🆕

  const categories = ["Semua", ...new Set(products.map((item) => item.category))];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get("category");
    if (categoryFromUrl && categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [location.search]);

  useEffect(() => {
    let result = products;

    if (selectedCategory !== "Semua") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    if (search.trim()) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(result);
  }, [search, selectedCategory]);

  useEffect(() => {
    fetch("https://api.quotable.io/random")
      .then((res) => res.json())
      .then((data) => setQuote(data.content));
  }, []);

  // ✅ Tambah ke localStorage + tampilkan modal
  const handleTambahKeranjang = (produk) => {
    const keranjangLokal = JSON.parse(localStorage.getItem("keranjang")) || [];
    const sudahAda = keranjangLokal.find((item) => item.id === produk.id);

    let updatedCart;
    if (sudahAda) {
      updatedCart = keranjangLokal.map((item) =>
        item.id === produk.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      const newItem = { ...produk, quantity: 1 };
      updatedCart = [...keranjangLokal, newItem];
    }

    localStorage.setItem("keranjang", JSON.stringify(updatedCart));

    // Tampilkan modal
    setProdukDitambahkan(produk.name);
    document.getElementById("keranjang_modal").showModal();
  };

  return (
    <div className="min-h-screen bg-[#fff4ed] px-6 py-10 pt-25">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-700 tracking-wide mb-2">
          PRODUK KAMI
        </h1>
        <p className="text-sm italic text-gray-500">{quote && `"${quote}"`}</p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Cari produk..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-pink-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white text-sm text-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-pink-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
            </svg>
          </div>
        </div>

        <div className="dropdown dropdown-start">
          <select
            className="appearance-none w-full pl-10 pr-8 py-2 rounded-full border border-pink-200 shadow-sm bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-pink-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </div>
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <svg
              className="w-4 h-4 text-pink-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-pink-100 rounded-2xl p-4 text-center shadow hover:shadow-md transition duration-200"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-32 h-32 object-contain mx-auto mb-4"
            />
            {/* <p className="text-xs text-orange-400 tracking-wide mb-1">SPECIALS</p> */}
            <h3 className="text-md font-semibold text-gray-800 mb-1">{p.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{p.price}</p>
            <div className="flex justify-center items-center gap-2">
              <Link to={`/produk/${p.id}`}>
                <button className="px-4 py-2 text-sm rounded-full bg-orange-700 text-white hover:bg-orange-500 transition">
                  Lihat Detail
                </button>
              </Link>
              <button
                onClick={() => handleTambahKeranjang(p)}
                className="p-2 rounded-full bg-black-100 hover:bg-orange-400 transition"
              >
                <svg
                  className="w-5 h-5 text-yellow-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.3 5.2a1 1 0 00.98 1.3h12.44a1 1 0 00.98-1.3L17 13M7 13l10 0M9 21h.01M15 21h.01"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🆕 Modal */}
      <dialog id="keranjang_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Berhasil!</h3>
          <p className="py-4">
            Produk <strong>{produkDitambahkan}</strong> telah ditambahkan ke keranjang.
          </p>
          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Tutup</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
}
