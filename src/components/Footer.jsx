import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#f2ba97] text-pink-600 pt-16 pb-8">
      <div className="w-full flex justify-center">
        <div className="w-full max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
            
            {/* Brand */}
            <div>
              <h2 className="text-2xl font-bold text-pink-500">Perfect Playtime</h2>
              <p className="text-sm mt-3 leading-relaxed text-le">
                Toko perlengkapan bayi yang menghadirkan kebahagiaan dalam setiap langkah kecil buah hati Anda.
              </p>
            </div>

            {/* Navigasi */}
            <div>
              <h3 className="font-semibold text-pink-500 mb-3">Navigasi</h3>
              <ul className="flex flex-col items-center gap-2 text-sm">
                <li><Link to="/" className="hover:text-pink-400 transition">Home</Link></li>
                <li><Link to="/Shop" className="hover:text-pink-400 transition">Produk</Link></li>
                <li><Link to="/About" className="hover:text-pink-400 transition">About</Link></li>
                {/* <li><Link to="/contact" className="hover:text-pink-400 transition">Contact</Link></li> */}
              </ul>
            </div>

            {/* Kontak */}
            <div>
              <h3 className="font-semibold text-pink-500 mb-3">Kontak</h3>
              <p className="text-sm mb-1">
                Jl. Kayangan No.55E, Limbungan Baru, Kec. Rumbai Pesisir, Kota Pekanbaru, Riau 28266
              </p>
              <p className="text-sm mb-1">
                <a
                  href="https://wa.me/6281363044964"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400 transition"
                >
                  WhatsApp: 0813-6304-4964
                </a>
              </p>
              {/* <p className="text-sm">Email: hello@perfectplaytime.com</p> */}
            </div>

            {/* Sosial Media */}
            <div>
              <h3 className="font-semibold text-pink-500 mb-3">Ikuti Kami</h3>
              <div className="flex justify-center space-x-4 text-xl">
                <a
                  href="https://www.instagram.com/lababyworld/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400 transition"
                >
                  <FaInstagram />
                </a>
                {/* <a
                  href="#"
                  className="hover:text-pink-400 transition"
                >
                  <FaFacebookF />
                </a> */}
                <a
                  href="https://www.tiktok.com/@lababyworld"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400 transition"
                >
                  <FaTiktok />
                </a>
              </div>
            </div>

          </div>

          {/* Garis bawah */}
          <div className="mt-12 border-t border-pink-200 pt-4 text-center text-xs text-pink-500">
            &copy; {new Date().getFullYear()} Perfect Playtime. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
