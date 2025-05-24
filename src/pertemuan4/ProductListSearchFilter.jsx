import { useState } from "react";
import productData from "./product.json";

export default function ProductList() {
  const [dataForm, setDataForm] = useState({
    searchTerm: "",
    selectedTag: "",
    selectedBrand: "",
  });

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setDataForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const _searchTerm = dataForm.searchTerm.toLowerCase();

  const filteredProducts = productData.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(_searchTerm) ||
      product.description.toLowerCase().includes(_searchTerm);

    const matchesTag = dataForm.selectedTag
      ? product.tags.includes(dataForm.selectedTag)
      : true;

    const matchesBrand = dataForm.selectedBrand
      ? product.details.brand === dataForm.selectedBrand
      : true;

    return matchesSearch && matchesTag && matchesBrand;
  });

  const allTags = [...new Set(productData.flatMap((p) => p.tags))];
  const allBrands = [...new Set(productData.map((p) => p.details.brand))];

  return (
    <div className="p-6 max-w-7xl mx-auto bg-[#ffffff] min-h-screen relative">
      <h1 className="text-4xl font-extrabold mb-8 text-[#000000] text-center drop-shadow-sm">
        Kebutuhan Bayi
      </h1>
      <div className="p-6 max-w-7xl mx-auto">
        {/* Filter dan Search */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            name="searchTerm"
            placeholder="Cari produk bayi..."
            className="p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
            value={dataForm.searchTerm}
            onChange={handleChange}
          />

          <select
            name="selectedTag"
            className="p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
            value={dataForm.selectedTag}
            onChange={handleChange}
          >
            <option value="">Semua Tag</option>
            {allTags.map((tag, index) => (
              <option key={index} value={tag}>
                {tag}
              </option>
            ))}
          </select>

          <select
            name="selectedBrand"
            className="p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
            value={dataForm.selectedBrand}
            onChange={handleChange}
          >
            <option value="">Semua Brand</option>
            {allBrands.map((brand, index) => (
              <option key={index} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        {/* Produk Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-white"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {item.name}
                </h2>
                <p className="text-gray-600 text-sm mb-2">
                  {item.description.slice(0, 80)}...
                </p>
                <p className="text-sm text-gray-700 mb-1">
                  <strong>Brand:</strong> {item.details.brand}
                </p>
                <p className="text-green-600 font-semibold mb-3">
                  Rp {item.price.toLocaleString()}
                </p>
                <a
                  href={item.details.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-blue-600 hover:underline"
                >
                  Kunjungi Website
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
