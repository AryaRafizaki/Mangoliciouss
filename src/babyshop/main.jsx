import { createRoot } from "react-dom/client";
import TailwindCSS from "./TailwindCSS";
import './tailwind.css';
import UserForm from "./UserForm";
import HitungGajiForm from "./HitungGajiForm";
import BabyShop from "./BabyShop";

createRoot(document.getElementById("root"))
  .render(
    <div>
      <TailwindCSS />
      <UserForm/>
      <HitungGajiForm/>
      <BabyShop/>
    </div>)