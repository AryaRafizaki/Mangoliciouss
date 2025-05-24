import { createRoot } from "react-dom/client";
import './tailwind.css';
import FrameworkList from "./FrameworkList";
import FrameworkListSearchFilter from "./FrameworkListSearchFilter";
import ResponsiveDesign from "./ResponsiveDesign"
import ProductListSearchFilter from "./ProductListSearchFilter";

createRoot(document.getElementById("root"))
    .render(
        <div className="m-8">
            {/* <FrameworkListSearchFilter/> */}
            {/* <FrameworkList/> */}
            {/* <ResponsiveDesign/> */}
            <ProductListSearchFilter/>
        </div>
    )

