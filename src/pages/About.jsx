export default function About() {
  return (
    <div className="bg-[#FFF1ED] text-gray-800">
      {/* HERO Section */}
      <div className="relative pt-17">
        <img
          src="/img/Bg_Bayi.jpg"
          alt="Hero Background"
          className="w-full h-[500px] object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold drop-shadow-lg leading-snug">
            Tempat Terbaik untuk <br /> Si Kecil Tersayang
          </h1>
          {/* <button className="mt-6 bg-white text-pink-500 font-semibold px-6 py-3 rounded-full shadow hover:bg-rose-100 transition">
            EXPLORE NOW
          </button> */}
        </div>
        <img src="/img/cloud.png" className="absolute top-10 left-10 w-16" alt="cloud" />
        {/* <img src="/img/moon.png" className="absolute top-20 right-14 w-20" alt="moon" /> */}
      </div>

      {/* ABOUT Section */}
      <div className="pt-28 pb-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Teks Section */}
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-rose-400 mb-4 leading-snug">
              <span className="text-yellow-400"></span> Awali Perjalanan Istimewa  <br />
              <span className="text-rose-500">Si Kecil Bersama Kami.</span>
            </h2>
            <p className="text-gray-600 mb-6">
               Temukan berbagai kebutuhan bayi dengan kualitas terbaik. Kami hadir untuk menemani setiap momen berharga tumbuh 
           kembang buah hati Anda dari yang pertama hingga yang selamanya berkesan.
            </p>
            {/* <button className="bg-rose-400 text-white px-6 py-3 rounded-full shadow hover:bg-rose-500 transition">
              EXPLORE
            </button> */}
          </div>

          {/* Gambar Bayi */}
          <div className="md:w-1/2">
            <div className="relative">
              <img
                src="/img/Bayi_perempuan.jpg"
                alt="Happy Baby"
                className="rounded-3xl w-full shadow-xl"
              />
              <img
                src="/img/sun.png"
                alt="Sun"
                className="absolute right-4 bottom-4 w-16 animate-bounce"
              />
            </div>
          </div>
        </div>

        {/* Icon Kategori */}
        {/* <div className="mt-16 flex flex-wrap justify-center items-center gap-6">
          {["Beds", "Tents", "Specials", "Carriage", "Bottles", "New", "Clothings", "Baths"].map((label, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-full shadow flex items-center justify-center mb-2">
                <img src={`/img/icon-${label.toLowerCase()}.png`} alt={label} className="w-8 h-8" />
              </div>
              <span className="text-sm text-gray-700">{label}</span>
            </div>
          ))}
        </div> */}
      </div>

      {/* FITUR Section */}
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
              SEMUA KEBUTUHAN <br />
              <span className="text-rose-500">SI KECIL</span>
            </h2>

            <ul className="text-gray-700 mb-6 space-y-2">
              <li>🕒 Monday–Friday 9:00–21:00</li>
              <li>🕒 Saturday 10:00–18:00</li>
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
    </div>
  );
}