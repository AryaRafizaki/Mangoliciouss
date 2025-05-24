import { MdDashboard } from "react-icons/md"; 
import { AiOutlineUnorderedList } from "react-icons/ai"; 
export default function PageHeader() {
    return (
        <div id="pageheader-container" className="flex items-center justify-between p-4">
            <div id="pageheader-left" className="flex flex-col">
                <span id="page-title" className="text-3xl font-semibold">
                    Produk
                </span>
                <div id="breadcrumb-links" className="flex items-center font-medium space-x-2 mt-2">
                    <span id="breadcrumb-home" className="text-gray-500"><MdDashboard /></span>
                    <span id="breadcrumb-separator" className="text-gray-500">/</span>
                    <span id="breadcrumb-current" className="text-gray-500"><AiOutlineUnorderedList /></span>
                </div>
            </div>
            <div id="action-button">
              
            </div>
        </div>
    );
}