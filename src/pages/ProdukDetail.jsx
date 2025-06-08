import { useParams } from "react-router-dom";
import products from "../data/products.json"; // ✔️ Benar


export default function ProdukDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) return <p className="p-6">Produk tidak ditemukan.</p>;

  return (
    <div className="min-h-screen bg-white p-6 max-w-3xl mx-auto">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover rounded-xl mb-6"
      />
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <p className="text-xl font-semibold text-rose-500 mb-4">{product.price}</p>
      <button
        className="bg-rose-400 text-white px-6 py-2 rounded hover:bg-rose-500"
        onClick={() => alert("Fitur pendaftaran belum tersedia")}
      >
        Daftar Sekarang
      </button>
    </div>
  );
}
