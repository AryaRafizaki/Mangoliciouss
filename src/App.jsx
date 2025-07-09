import './assets/tailwind.css';
import React from 'react';
import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Loading from './components/Loading';
import ProdukDetail from './pages/ProdukDetail';
import Transaksi from './pages/Transaksi';
import Testimonial from './pages/Testimonial';
// import Dashboard from "./pages/Dashboard";
// import Shop from "./pages/Shop";
// import About from './pages/About';
// import Contact from './pages/Contact';
// import NotFound from "./pages/NotFound";
// import Halaman403 from "./pages/Error403";
// import Error401 from './pages/Error401';
// import Error400 from './pages/Error400';
// // import MainLayout from './layouts/MainLayout';
// import Login from './pages/auth/Login';
// import Register from './pages/auth/Register';
// import Forgot from './pages/auth/Forgot';
// import AuthLayout from './layouts/AuthLayout';
const Dashboard = React.lazy(() => import("./pages/Dashboard"))
const Shop = React.lazy(() => import("./pages/Shop"))
const About = React.lazy(() => import("./pages/About"))
const Contact = React.lazy(() => import("./pages/Contact"))
const NotFound = React.lazy(() => import("./pages/NotFound"))
const Error403 = React.lazy(() => import("./pages/Error403"))
const Error401 = React.lazy(() => import("./pages/Error401"))
const Error400 = React.lazy(() => import("./pages/Error400"))
const MainLayout = React.lazy(() => import("./layouts/MainLayout"))
const Login = React.lazy(() => import("./pages/auth/Login"))
const Register = React.lazy(() => import("./pages/auth/Register"))
const Forgot = React.lazy(() => import("./pages/auth/Forgot"))
const AuthLayout = React.lazy(() => import("./layouts/AuthLayout"))
const GuestLayout = React.lazy(() => import("./layouts/GuestLayout"));
const HalamanUtama = React.lazy(() => import("./pages/guest/HalmanUtama"));
const Product = React.lazy(() => import("./pages/guest/Product"));
const AboutGuest = React.lazy(() => import("./pages/guest/AboutGuest"));
const Ulasan = React.lazy(() => import("./pages/Ulasan"));
const Keranjang = React.lazy(() => import("./pages/Keranjang"));
function App() {


  return (

        <Suspense fallback={<Loading />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/server-error" element={<Error401 />} />
              <Route path="*" element={<NotFound />} />
              <Route path="server" element={<Error403 />} />
              <Route path="akses" element={<Error400 />} />
              <Route path="/" element={<Dashboard />} />
              <Route path="/Shop" element={<Shop />} />
              <Route path="/About" element={<About />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/produk/:id" element={<ProdukDetail/>} />
              <Route path="/Ulasan" element={<Ulasan />} />
              <Route path="/Keranjang" element={<Keranjang />} />
              <Route path="/Transaksi" element={<Transaksi />} />
              <Route path="/Testimonial" element={<Testimonial/>} />
            </Route>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot" element={<Forgot />} />
            </Route>
            <Route element={<GuestLayout/>}>
          <Route path="/home" element={<HalamanUtama/>}/>
          <Route path="/produk" element={<Product/>}/>
          <Route path="/aboutguest" element={<AboutGuest/>}/>
        </Route>
          </Routes>
          </Suspense>

  )
}

export default App
