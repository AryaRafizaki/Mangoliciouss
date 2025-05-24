import { AiOutlineStar } from "react-icons/ai";
import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
    return (
        <div id="dashboard-container">
            <PageHeader />
            <div id="dashboard-grid" className="p-5 grid sm:grid-cols-2 md:grid-cols-2 gap-4">
                <div id="dashboard-orders" className="flex items-center space-x-6 bg-white rounded-lg shadow-lg p-8 w-full min-h-[180px]">

                    <img
                        src="./public/img/stroller.jpg"
                        alt="Produk"
                        className="max-w-[150px] h-[150px] object-cover rounded-lg"
                    />
                    <div id="orders-info" className="flex flex-col">
                        <span id="delivered-count" className="text-[17px] font-bold text-gray-800 mb-2">Stroller Bayi</span>
                        <span id="delivered-price" className=" text-[17px] font-semibold text-green-400 mb-2">Rp 450.000,00</span>
                        <span id="orders-text" className="text-gray-400">4,8/5<AiOutlineStar /></span>
                    </div>
                </div>

                <div id="dashboard-delivered" className="flex items-center space-x-5 bg-white rounded-lg shadow-md p-4">
                    <img
                        src="./public/img/bakmandi.jpeg"
                        alt="Produk"
                        className="max-w-[150px] h-[150px] object-cover rounded-lg"
                    />
                    <div id="delivered-info" className="flex flex-col">
                        <span id="delivered-count" className="text-[17px] font-bold text-gray-800 mb-2">Bak Mandi Bayi</span>
                        <span id="delivered-price" className=" text-[17px] font-semibold text-green-400 mb-2">Rp 450.000,00</span>
                        <span id="delivered-text" className="text-gray-400">4,5/5<AiOutlineStar /></span>
                    </div>
                </div>

                <div id="dashboard-canceled" className="flex items-center space-x-5 bg-white rounded-lg shadow-md p-4">
                    <img
                        src="./public/img/bantalmenyusui.jpg"
                        alt="Produk"
                        className="max-w-[150px] h-[150px] object-cover rounded-lg"
                    />
                    <div id="canceled-info" className="flex flex-col">
                        <span id="delivered-count" className="text-[17px] font-bold text-gray-800 mb-2">Bak Mandi Bayi</span>
                        <span id="delivered-price" className=" text-[17px] font-semibold text-green-400 mb-2">Rp 100.000,00</span>
                        <span id="delivered-text" className="text-gray-400">4,2/5<AiOutlineStar /></span>
                    </div>
                </div>

                <div id="dashboard-revenue" className="flex items-center space-x-5 bg-white rounded-lg shadow-md p-4">
                    <img
                        src="./public/img/baju.jpg"
                        alt="Produk"
                        className="max-w-[150px] h-[150px] object-cover rounded-lg"
                    />
                    <div id="canceled-info" className="flex flex-col">
                        <span id="delivered-count" className="text-[17px] font-bold text-gray-800 mb-2">Baju</span>
                        <span id="delivered-price" className=" text-[17px] font-semibold text-green-400 mb-2">Rp 120.000,00</span>
                        <span id="delivered-text" className="text-gray-400">4,5/5<AiOutlineStar /></span>
                    </div>
                </div>
            </div>
        </div>
    );
}