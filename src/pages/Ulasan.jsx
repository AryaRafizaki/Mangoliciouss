import React, { useState, useEffect } from "react";
import { ulasanAPI } from "../services/ulasanAPI";
import AlertBox from "../components/AlertBox";
import GenericTable from "../components/GenericTable";
import { AiFillDelete } from "react-icons/ai";

export default function Ulasan() {
  const [dataForm, setDataForm] = useState({ name: "", comments: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [ulasan, setUlasan] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const loadUlasan = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await ulasanAPI.fetchUlasan();
      setUlasan(Array.isArray(response) ? response : []);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Gagal memuat data ulasan.");
      setUlasan([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUlasan();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await ulasanAPI.createUlasan(dataForm);
      setSuccess("Ulasan berhasil ditambahkan!");
      setDataForm({ name: "", comments: "" });
      setTimeout(() => setSuccess(""), 3000);
      loadUlasan();
    } catch (err) {
      console.error("Create error:", err);
      setError("Terjadi kesalahan saat menambahkan ulasan.");
    } finally {
      setLoading(false);
    }
  };

  // const handleDelete = async (id) => {
  //   if (!window.confirm("Yakin ingin menghapus ulasan ini?")) return;
  //   try {
  //     setLoading(true);
  //     setError("");
  //     await ulasanAPI.deleteUlasan(id);
  //     setSuccess("Ulasan berhasil dihapus!");
  //     setTimeout(() => setSuccess(""), 3000);
  //     loadUlasan();
  //   } catch (err) {
  //     console.error("Delete error:", err);
  //     setError("Gagal menghapus ulasan.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <div className="bg-[#FFF5E5] min-h-screen py-12 pt-20">
      <div className="max-w-3xl mx-auto p-6 bg-[#FFF5E5] rounded-2xl">
        <h2 className="text-3xl font-bold text-pink-400 mb-6">Berikan Ulasan Anda</h2>

        {error && <AlertBox type="error">{error}</AlertBox>}
        {success && <AlertBox type="success">{success}</AlertBox>}

        {/* Form Tambah Ulasan */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Tambah Ulasan</h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={dataForm.name}
              onChange={handleChange}
              placeholder="Nama"
              required
              className="w-full p-3 bg-gray-50 rounded-2xl border border-gray-200"
              disabled={loading}
            />
            <textarea
              name="comments"
              value={dataForm.comments}
              onChange={handleChange}
              placeholder="Komentar"
              rows="3"
              required
              minLength={5}
              className="w-full p-3 bg-gray-50 rounded-2xl border border-gray-200"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-pink-300 text-white rounded-2xl hover:bg-pink-400 transition"
            >
              {loading ? "Mohon Tunggu..." : "Tambah Data"}
            </button>
          </form>
        </div>

        {/* Daftar Ulasan */}
        <div className="bg-pink-100 rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Daftar Ulasan ({ulasan.length})
            </h3>
          </div>
          {ulasan.length === 0 ? (
            <div className="px-6 py-4 text-gray-500">Belum ada ulasan.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-pink-400 text-white">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">#</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Nama</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Komentar</th>
                    {/* <th className="px-6 py-3 text-left text-sm font-semibold">Aksi</th> */}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {ulasan.map((item, index) => (
                    <tr key={item.id}>
                      <td className="px-6 py-4">{index + 1}</td>
                      <td className="px-6 py-4">{item.name}</td>
                      <td className="px-6 py-4 max-w-xs truncate">{item.comments}</td>
                      <td className=" py-4">
                        {/* <button
                          onClick={() => handleDelete(item.id)}
                          title="Hapus"
                          disabled={loading}
                        >
                          <AiFillDelete className="text-red-500 text-xl hover:text-red-700" />
                        </button> */}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
