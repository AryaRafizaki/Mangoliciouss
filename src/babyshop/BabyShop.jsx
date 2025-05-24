import { useState } from "react";
import Alert from "./components/alert";
import Card from "./components/card";
import InputField from "./components/InputField";

export default function BabyShop() {
  const [namaProduk, setNamaProduk] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("");
  const [ukuran, setUkuran] = useState("");

  const kategoriOptions = [
    { value: "pakaian", label: "👕 Pakaian Bayi" },
    { value: "mainan", label: "🧸 Mainan Bayi" },
    { value: "perlengkapan", label: "🍼 Perlengkapan Bayi" },
  ];

  const ukuranOptions = ["Newborn", "0-3 Bulan", "3-6 Bulan", "6-12 Bulan", "1-2 Tahun"];

  // Validasi Form
  const isFormValid =
    namaProduk.trim() !== "" &&
    harga !== "" &&
    kategori !== "" &&
    (kategori !== "pakaian" || ukuran !== "");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-100 p-6">
      <Card judul="🍼 Tambah Produk BabyShop">
        
        {/* Input Nama Produk */}
        <InputField
          label="Nama Produk"
          type="text"
          placeholder="Masukkan nama produk..."
          value={namaProduk}
          onChange={(e) => setNamaProduk(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
        />
        {!namaProduk.trim() && <Alert pesan="Silakan masukkan nama produk!" type="kosong" />}

        {/* Input Harga Produk */}
        <InputField
          label="Harga (Rp)"
          type="number"
          placeholder="Masukkan harga produk..."
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
        />
        {!harga && <Alert pesan="Silakan masukkan harga produk!" type="kosong" />}

        {/* Dropdown Kategori Produk */}
        <div className="mb-4">
          <label className="block text-gray-600 font-medium mb-2">Kategori Produk</label>
          <select
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value="">Pilih Kategori...</option>
            {kategoriOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {!kategori && <Alert pesan="Silakan pilih kategori produk!" type="kosong" />}
        </div>

        {/* Dropdown Ukuran (Hanya jika kategori 'Pakaian' dipilih) */}
        {kategori === "pakaian" && (
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">Ukuran</label>
            <select
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              value={ukuran}
              onChange={(e) => setUkuran(e.target.value)}
            >
              <option value="">Pilih Ukuran...</option>
              {ukuranOptions.map((size, index) => (
                <option key={index} value={size}>
                  {size}
                </option>
              ))}
            </select>
            {!ukuran && kategori === "pakaian" && <Alert pesan="Silakan pilih ukuran pakaian!" type="kosong" />}
          </div>
        )}

        {/* Tombol Simpan (Hanya muncul jika form valid) */}
        {isFormValid && (
          <button className="w-full bg-green-500 text-white p-3 rounded-lg font-semibold hover:bg-green-600 transition duration-300 mt-4">
            Simpan Produk
          </button>
        )}
      </Card>
    </div>
  );
}
