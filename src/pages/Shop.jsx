import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json";

export default function Shop() {
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(products);
  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetch("https://api.quotable.io/random")
      .then((res) => res.json())
      .then((data) => setQuote(data.content));
  }, []);

  useEffect(() => {
    setFiltered(
      products.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-[#fff4ed] px-6 py-10">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-pink-500 tracking-wide mb-2">
          NEW ARRIVALS
        </h1>
        <p className="text-sm italic text-gray-500">{quote && `"${quote}"`}</p>
      </div>

      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Cari produk..."
          className="border border-pink-200 bg-white rounded-full px-4 py-2 w-full max-w-sm text-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Products Grid */}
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
            <p className="text-xs text-pink-400 tracking-wide mb-1">SPECIALS</p>
            <h3 className="text-md font-semibold text-pink-500 mb-1">{p.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{p.price}</p>
            <Link to={`/produk/${p.id}`}>
              <button className="px-4 py-2 text-sm rounded-full bg-pink-400 text-white hover:bg-pink-500 transition">
                Lihat Detail
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
