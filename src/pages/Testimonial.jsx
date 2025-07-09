import { useEffect, useState } from "react";
import { testimonial } from "../services/testimonialAPI";

export default function Testimonial() {
  const [form, setForm] = useState({ name: "", testimoni: "", rating: 5 });
  const [testimoniList, setTestimoniList] = useState([]);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTestimoni();
  }, []);

  const fetchTestimoni = async () => {
    try {
      const data = await testimonial.fetchAll();
      setTestimoniList(data.reverse());
    } catch (err) {
      console.error("Gagal fetch testimoni:", err);
      setError("Gagal memuat testimoni.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "rating" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await testimonial.create({
        name: form.name,
        rating: form.rating,
        testimoni: form.testimoni,
      });

      setSuccess("Testimoni berhasil dikirim!");
      setForm({ name: "", testimoni: "", rating: 5 });
      fetchTestimoni();
    } catch (err) {
      console.error("Error saat kirim:", err.response?.data || err.message);
      setError("Gagal mengirim testimoni.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff4ed] px-4 pt-28 pb-16">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-pink-500 text-center">Testimoni Pelanggan</h1>

        {/* Form Testimoni */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nama Anda"
            required
            className="w-full p-3 border border-gray-300 rounded-xl"
          />
          <textarea
            name="testimoni"
            value={form.testimoni}
            onChange={handleChange}
            placeholder="Komentar / Ulasan"
            rows={3}
            required
            className="w-full p-3 border border-gray-300 rounded-xl"
          />
          <select
            name="rating"
            value={form.rating}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-xl"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} ⭐
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full"
          >
            {loading ? "Mengirim..." : "Kirim Testimoni"}
          </button>
        </form>

        {/* Notifikasi */}
        {success && (
          <div className="p-4 bg-green-100 text-green-700 rounded-xl text-center font-semibold">
            {success}
          </div>
        )}
        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-xl text-center font-semibold">
            {error}
          </div>
        )}

        {/* Daftar Testimoni */}
        <div className="space-y-4">
          {testimoniList.map((t, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-xl shadow border border-gray-100"
            >
              <div className="flex justify-between items-center mb-1">
                <h3 className="text-lg font-bold text-pink-600">{t.name}</h3>
                <p className="text-yellow-500 text-sm">
                  {"⭐".repeat(t.rating)}
                </p>
              </div>
              <p className="text-gray-700">{t.testimoni}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
