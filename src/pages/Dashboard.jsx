import { AiOutlineStar } from "react-icons/ai";
import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import PageHeader from "../components/PageHeader";
import React, { useState } from "react";

export default function Dashboard() {
    const products = [
        {
          name: "Baju Bayi",
          price: "Rp. 250.000",
          image: "public/img/baju.jpg",
          stock: true,
        },
        {
          name: "Sepatu Bayi",
          price: "Rp. 150.000",
          image: "public/img/sepatu.jpeg",
          stock: true,
        },
        {
          name: "Popok Bayi",
          price: "Rp. 100.000",
          image: "public/img/popok.jpeg",
          stock: true,
        },
        {
          name: "Perlak Bayi",
          price: "Rp. 399.000",
          image: "public/img/perlak.jpg",
          stock: true,
        },
      ];
    return (
        <div className="min-h-screen bg-white p-6">
        <h1 className="text-2xl font-bold mb-6">Produk</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div key={i} className="border rounded-xl p-4 shadow hover:shadow-md transition">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h3 className="text-md font-semibold text-gray-800">{p.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{p.price}</p>
              <button
                disabled={!p.stock}
                className={`w-full py-2 rounded-md text-white ${
                  p.stock ? "bg-rose-400 hover:bg-rose-500" : "bg-gray-300 cursor-not-allowed"
                }`}
              >
                {p.stock ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }