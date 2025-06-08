import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json"; // ✔️ Benar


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
    <div className="min-h-screen bg-white p-6">
      <h1 className="text-2xl font-bold mb-2">Produk</h1>
      {quote && <p className="italic text-sm text-gray-600 mb-6">"{quote}"</p>}

      <input
        type="text"
        placeholder="Cari produk..."
        className="border p-2 rounded w-full md:w-1/3 mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="border rounded-xl p-4 shadow hover:shadow-md transition"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-md font-semibold text-gray-800">{p.name}</h3>
            <p className="text-sm text-gray-500 mb-3">{p.price}</p>
            <Link to={`/produk/${p.id}`}>
              <button className="w-full py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600">
                Lihat Detail
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
