import { useParams } from "react-router-dom";
import products from "../data/products.json";

export default function ProdukDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product)
    return <p className="p-6 text-center text-red-500">Produk tidak ditemukan.</p>;

  return (
    <div className="min-h-screen bg-[#fff4ed] px-6 pt-28 pb-10"> {/* pt-28 agar turun dari header */}
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-10 grid md:grid-cols-2 gap-8">
        {/* Gambar Produk */}
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-[400px] object-contain rounded-2xl shadow-md"
          />
        </div>

        {/* Informasi Produk */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-pink-500 mb-4">
            {product.name}
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
          <p className="text-2xl font-semibold text-rose-500 mb-6">{product.price}</p>

          <button
            className="bg-rose-400 hover:bg-rose-500 transition text-white font-semibold py-3 px-6 rounded-full shadow-md w-full md:w-auto"
            onClick={() => alert("Fitur pembelian belum tersedia")}
          >
            🛒 Beli Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
