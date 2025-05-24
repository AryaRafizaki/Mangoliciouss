import { Link } from "react-router-dom";

export default function Error403(){
    return(
        <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-800">
                <div className="text-center">
                    <h1 className="text-9xl font-extrabold text-red-500">403</h1>
                    <p className="text-2xl mt-4">Akses Ditolak</p>
                    <p className="text-lg text-gray-600">Kamu tidak punya izin untuk mengakses halaman ini. Hubungi admin kalau kamu merasa ini kesalahan.</p>
                    <div className="mt-8">
                        <Link
                        to="/"
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                        >
                            Kembali ke Beranda
                        </Link>
                    </div>
                </div>
            </div>
    ) 
}