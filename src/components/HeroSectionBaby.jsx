// src/components/HeroSectionBaby.js
import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import products from "../data/products.json";

const HeroSectionBaby = () => {
  const navigate = useNavigate(); // ⬅️ inisialisasi navigator

  const handleOrderNow = () => {
    navigate("/shop");
  };
  const newArrivals = products.slice(0, 3); // ambil 6 produk pertama dari JSON
  const categories = [
    "Mango",
    "Strawberry",
    "Sticky Rice"
    // "Perlengkapan Tidur",
    // "Perlengkapan Jalan-Jalan",
    // "Perlengkapan Makan & Minum",
  ];

  return (
    <section className="bg-[#fff4ed] pt-24 px-6 pb-12">
      {/* Hero Top Section */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto">
        <div className="text-center md:text-left mt-10 md:mt-0">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-gray-700">Selamat Datang di</span><br />
            <span className="text-orange-600">Mangoliciouss</span>
          </h1>
          <button
            onClick={handleOrderNow}
            className="mt-6 px-8 py-3 bg-orange-500 text-white font-semibold rounded-full shadow-md hover:bg-orange-600 transition duration-300"
          >
            Order Now
          </button>
        </div>
        <div className="w-full md:w-1/2 flex justify-end pr-4 md:pr-12">
          <img
            src="/img/LogoMangga.png"
            alt="Logo"
            className="w-100 h-auto object-contain"
          />
        </div>
      </div>

      {/* Begin Journey Section */}
      <div className="mt-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-orange-500 mb-4">
            Nikmati Kesegaran Mangga Pilihan dalam Setiap Menu
          </h2>
          <p className="text-gray-600 mb-4">
            Temukan berbagai olahan mangga dengan kualitas premium yang memanjakan lidah.
            Kami hadir untuk menemani setiap momen santaimu dengan rasa manis alami
            yang segar dan tak terlupakan.
          </p>
          {/* <button className="px-6 py-3 bg-pink-400 text-white font-semibold rounded-full shadow hover:bg-pink-500 transition">
            Explore
          </button> */}
        </div>
        <div>
          <img
            src="/img/Mangga.jpeg"
            alt="Baby Journey"
            className="rounded-3xl shadow-md"
          />
        </div>
      </div>
      {/* <div className="mt-20 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-500 mb-8 tracking-wide">
          <span className="text-red-400">Pantun jenaka</span>
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <div className="bg-white rounded-3xl p-4 shadow-md relative max-w-xs">
            <div className="absolute -left-8 -top-8">

            </div>

            <div className="mt-4 text-left">
              <h3 className="font-semibold text-lg text-gray-700">
                Tetangga baru namanya Mamat
                Punya istri namanya Sua
                Kakek cerita terlalu semangat
                Gigi palsunya copot semua
                <br />
              </h3>

            </div>
          </div>
          <div className="max-w-sm">
            <h3 className="font-semibold text-lg text-gray-700">
                Tetangga baru namanya Mamat
                <br />
                 Punya istri namanya Sua
                 <br/>
                 Kakek cerita terlalu semangat
                 <br/>
                  Gigi palsunya copot semua
              </h3>
          </div>
        </div>
      </div> */}
      {/* Product Categories - dengan navigasi */}
      {/* Product Categories - dengan navigasi */}
      <div className="mt-12 flex flex-wrap justify-center gap-40 px-4 text-sm">
  {categories.map((label, idx) => (
    <Link
      key={idx}
      to={`/shop?category=${encodeURIComponent(label)}`}
      className="flex flex-col items-center gap-3 transition-transform duration-300 hover:scale-105"
    >
      {/* Circle Icon Container */}
      <div className="w-16 h-16 bg-white rounded-full shadow-sm border border-orange-100 flex items-center justify-center hover:shadow-md transition-shadow">
        {/* Menggunakan emoji mangga sebagai ikon default, atau bisa diganti sesuai kategori */}
        <span className="text-2xl">🥭</span>
      </div>
      
      {/* Label Text */}
      <span className="text-orange-700 font-semibold tracking-wide">
        {label}
      </span>
    </Link>
  ))}
</div>


      {/* Best Seller Section */}
      <div className="mt-20 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-500 mb-8 tracking-wide">
          <span className="text-red-400">Best Seller</span>
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <div className="bg-white rounded-3xl p-4 shadow-md relative max-w-xs">
            <div className="absolute -left-8 -top-8">
              {/* <img src="/img/Rainbow.png" alt="Rainbow" className="w-28" /> */}
            </div>
            <img
              src="/img/MangoCreamy.jpeg"
              alt="Baju Bayi"
              className="rounded-2xl"
            />
            <div className="mt-4 text-left">
              <h3 className="font-semibold text-lg text-orange-600">
                Mango <br />Creamy
              </h3>
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-700 font-semibold">Rp. 15.000</span>
                <Link
                  to="/produk/1"
                  className="bg-orange-700 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-500 transition"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-4 shadow-md relative max-w-xs">
            <img
              src="/img/ManggaHD.jpeg"
              alt="Baby Sitting"
              className="rounded-4xl shadow-md"
            />
          </div>
        </div>
      </div>

      {/* Magic Steps Section */}
      {/* <div className="mt-20 max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-10 tracking-wide">
          Kami Hadirkan Kesegaran Mangga Terbaik <br className="md:hidden" />
          <span className="text-red-400">di Setiap Sajian Kami</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              title: "Temukan Menu Mangga Terbaik",
              desc: "Nikmati berbagai varian olahan mangga premium yang manis dan menggugah selera.",
            },
            {
              title: "Jelajahi Menu dengan Detail Menggiurkan",
              desc: "Nikmati pengalaman memilih dessert favorit dengan visual cantik dan deskripsi rasa yang lengkap.",
            },
            {
              title: "Pemesanan Praktis & Mudah",
              desc: "Pesan minuman favoritmu dengan cepat melalui website, nyaman di semua perangkat.",
            },
            {
              title: "Kesegaran Terjamin Setiap Hari",
              desc: "Semua kelezatan mangga tersedia di sini. Dibuat fresh, higienis, dan terpercaya!",
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl shadow-md">
              <div className="text-3xl font-bold text-gray-700 mb-2">{idx + 1}</div>
              <h3 className="text-md font-semibold text-orange-500">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div> */}

      {/* New Arrivals Section with JSON data */}
      <div className="mt-20 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6 px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500">
            Produk
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
          {products.slice(0, 3).map((product) => (
            <div key={product.id} className="bg-white rounded-3xl shadow-md p-4 text-center">
              <img src={product.image} alt={product.name} className="mx-auto w-32 h-32 object-contain" />
              <h3 className="text-md font-semibold text-gray-700 mt-4">{product.name}</h3>
              <p className="text-pink-500 font-bold mt-1">{product.price}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/shop">
            <button className="bg-orange-700 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-500 transition">
              Selengkapnya
            </button>
          </Link>
        </div>
      </div>

      {/* CONTACT Section */}
      {/* <div className="bg-[#FFF1ED] px-4 md:px-12 py-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <img
              src="/img/KataMangga.jpeg"
              alt="Kids Playing"
              className="rounded-3xl w-full shadow-xl"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-orange-600 mb-6">
              SEMUA KEBUTUHAN <br />
              <span className="text-orange-500">SI KECIL</span>
            </h2>
            <ul className="text-gray-700 mb-6 space-y-2">
              <li>🕒 Monday–Sunday 12:00–22:00</li>
              <li>🕒 Saturday-Sunday 8:00–22:00</li>
              <li>
                <a
                  href="https://wa.me/6281363044964?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20produk%20babyshop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-green-600"
                >
                  📞 +6281363044964
                </a>
              </li>
              <li>
                📍
                <a
                  href="https://www.google.com/maps/place/LA+Baby+World+%26+Gift/@0.5605755,101.4437304,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  LA Baby World & Gift
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div> */}

      {/* Product Showcase Gallery */}
      {/* <div className="mt-12 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 px-4">
        {[
          "/img/Bawah1.png",
          "/img/Bawah2.png",
          "/img/Bawah3.png",
          "/img/Bawah4.png",
          "/img/Bawah5.png",
        ].map((src, idx) => (
          <div key={idx} className="rounded-2xl overflow-hidden shadow-md">
            <img src={src} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div> */}
    </section>
  );
};

export default HeroSectionBaby;
