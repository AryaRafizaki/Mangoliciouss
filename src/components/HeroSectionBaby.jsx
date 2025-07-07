// src/components/HeroSection.js
import React from 'react';
import { Link } from "react-router-dom";
import products from "../data/products.json";

const HeroSectionBaby = () => {
  const newArrivals = products.slice(0, 6); // ambil 6 produk pertama dari JSON

  return (
    <section className="bg-[#fff4ed] pt-24 px-6 pb-12">
      {/* Hero Top Section */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto">
        <div className="text-center md:text-left mt-10 md:mt-0">
          <h1 className="text-4xl md:text-5xl font-bold text-pink-500 leading-tight">
            Selamat Datang<br />
            <span className="text-red-400">Lababy World & Gift</span>
          </h1>
          <button className="mt-6 px-6 py-3 bg-pink-400 text-white font-semibold rounded-full shadow-md hover:bg-pink-500 transition">
            Order Now
          </button>
        </div>
        <div className="w-full md:w-1/2 flex justify-end pr-4 md:pr-12">
          <img
            src="/img/Lgo.png"
            alt="Logo"
            className="w-100 h-auto object-contain"
          />
        </div>
      </div>


      {/* Begin Journey Section */}
      <div className="mt-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-pink-500 mb-4">
            <span className="inline-block"></span> Awali Perjalanan Istimewa Si Kecil Bersama Kami
          </h2>
          <p className="text-gray-600 mb-4">
            Temukan berbagai kebutuhan bayi dengan kualitas terbaik. Kami hadir untuk menemani setiap momen berharga tumbuh
            kembang buah hati Anda dari yang pertama hingga yang selamanya berkesan.
          </p>
          <button className="px-6 py-3 bg-pink-400 text-white font-semibold rounded-full shadow hover:bg-pink-500 transition">
            Explore
          </button>
        </div>
        <div>
          <img
            src="/img/Bayi_perempuan.jpg"
            alt="Baby Journey"
            className="rounded-3xl shadow-md"
          />
        </div>
      </div>

      {/* Product Categories */}
      <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-sm">
        {[
          "Beds", "Tents", "Specials", "Carriage",
          "Bottles", "New", "Clothings", "Baths"
        ].map((label, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center gap-2 text-center"
          >
            <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center">
              <span className="text-pink-400 text-lg">👶</span>
            </div>
            <span className="text-pink-500 font-medium">{label}</span>
          </div>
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
              <img src="/img/Rainbow.png" alt="Rainbow" className="w-28" />
            </div>
            <img
              src="/img/baju.jpg"
              alt="Wooden Baby Chair"
              className="rounded-2xl"
            />
            <div className="mt-4 text-left">
              <h3 className="font-semibold text-lg text-gray-700">
                Baju<br />Baju Bayi
              </h3>
              <div className="flex justify-between items-center mt-2">
                <span className="text-pink-500 font-semibold">Rp. 250.000</span>

                {/* Ganti button dengan Link */}
                <Link
                  to="/produk/1" // Ganti "1" dengan ID produk sebenarnya
                  className="bg-pink-400 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-500 transition"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          </div>

          <div className="max-w-sm">
            <img
              src="/img/baju.jpg"
              alt="Baby Sitting"
              className="rounded-3xl shadow-md"
            />
          </div>
        </div>
      </div>

      {/* Magic Steps Section */}
      <div className="mt-20 max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-10 tracking-wide">
          Kami Hadirkan Keajaiban di Rumah Anda <br className="md:hidden" />
          <span className="text-red-400">dengan Koleksi Terbaik Kami</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              title: "Temukan Produk Lucu dan Unik",
              desc: "Penuhi hari-hari si kecil dengan pilihan perlengkapan yang imut dan berkualitas.",
            },
            {
              title: "Jelajahi Koleksi dengan Detail Menawan",
              desc: "Nikmati pengalaman berbelanja dengan visual cantik dan deskripsi lengkap.",
            },
            {
              title: "Desain Mobile Friendly & Mudah Digunakan",
              desc: "Belanja dari mana saja dengan tampilan website yang nyaman di semua perangkat.",
            },
            {
              title: "Lengkapi Kebutuhan Buah Hati",
              desc: "Semua kebutuhan bayi tersedia dalam satu tempat. Praktis dan terpercaya!",
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl shadow-md">
              <div className="text-3xl font-bold text-pink-400 mb-2">{idx + 1}</div>
              <h3 className="text-md font-semibold text-pink-500">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>


      {/* New Arrivals Section with JSON data */}
      <div className="mt-20 max-w-6xl mx-auto">
        {/* Judul dan tombol atas */}
        <div className="flex items-center justify-between mb-6 px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500">
            Produk
          </h2>
        </div>
        {/* Daftar produk (hanya 3) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
          {products.slice(0, 3).map((product) => (
            <div key={product.id} className="bg-white rounded-3xl shadow-md p-4 text-center">
              <img src={product.image} alt={product.name} className="mx-auto w-32 h-32 object-contain" />
              <h3 className="text-md font-semibold text-gray-700 mt-4">{product.name}</h3>
              <p className="text-pink-500 font-bold mt-1">{product.price}</p>
            </div>
          ))}
        </div>
        {/* Tombol "Selengkapnya" di bawah tengah */}
        <div className="mt-10 text-center">
          <Link to="/shop">
            <button className="bg-pink-400 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-500 transition">
              Selengkapnya
            </button>
          </Link>
        </div>
      </div>


      {/* CONTACT Section */}
      <div className="bg-[#FFF1ED] px-4 md:px-16 py-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Gambar anak-anak */}
          <div className="md:w-1/2">
            <img
              src="/img/Kids_playing.jpg"
              alt="Kids Playing"
              className="rounded-3xl w-full shadow-xl"
            />
          </div>

          {/* Info Kontak */}
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-rose-400 mb-6">
              EVERYTHING A <br />
              <span className="text-rose-500">BABY NEEDS</span>
            </h2>

            <ul className="text-gray-700 mb-6 space-y-2">
              <li>🕒 Monday–Friday 8:00–22:00</li>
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
                  href="https://www.google.com/maps/place/LA+Baby+World+%26+Gift/@0.5605755,101.4437304,17z/data=!3m1!4b1!4m6!3m5!1s0x31d5ad0f786d0599:0x3ad90bca0a89fb0d!8m2!3d0.5605701!4d101.4463053!16s%2Fg%2F11sckhlxnq?entry=ttu"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-blue-500 hover:underline"
                >
                  LA Baby World & Gift
                </a>
              </li>

            </ul>
          </div>
        </div>
      </div>

      {/* Product Showcase Gallery */}
      <div className="mt-12 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 px-4">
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
      </div>
    </section>
  );
};

export default HeroSectionBaby;
