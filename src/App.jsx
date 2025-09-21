import { useEffect, useState } from "react";
import Adminhome from "./AdminPages/Adminhome";
import AdminLogin from "./AdminPages/AdminLogin"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import axios from "axios";
import ChangePassword from "./AdminPages/ChangePassword";
import ForgetPass from "./AdminPages/ForgetPass";
import ResetPassLink from "./AdminPages/ResetPassLink";
import AddCategory from "./AdminPages/AddCategory";
import AddProduct from "./AdminPages/AddProduct";
import ViewProduct from "./AdminPages/ViewProduct";
import ContactUs from "./UserPages/ContactUs.";
import Product from "./UserPages/Product";
function App() {
  const token = localStorage.getItem('token');
  const [tokendt, setTokendt] = useState({ token });

  useEffect(() => {
    const checkToken = async () => {
      try {
        const res = await axios.post('http://localhost:5000/adminloginapi/checktoken', tokendt);
        if (res.data.tokensts === 1) {
          localStorage.removeItem('aid');
          localStorage.removeItem('aname');
          localStorage.removeItem('aemail');
          localStorage.removeItem('token');
        }
      } catch (error) {
        console.error(error);
      }
    }
    checkToken();
  },[]);

  return (
    <BrowserRouter>
      <Routes>
         {/* <Route path="/" element={<h2>Home Page</h2>} /> */}
        <Route exact path="/" element={<AdminLogin />} />
        <Route exact path="/adminhome" element={<Adminhome />} />
        <Route exact path="/adminchangepass" element={<ChangePassword />} />
        <Route exact path="/adminforgetpass" element={<ForgetPass />} />
        <Route exact path="/adminpassreset/:rtoken" element={<ResetPassLink />} />
        <Route exact path="/addcategory" element={<AddCategory />} />
        <Route exact path="/addproduct" element={<AddProduct />} />
        <Route exact path="/viewproduct" element={<ViewProduct />} />
        <Route exact path="/contactus" element={<ContactUs />} />
        <Route exact path="/product" element={<Product />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
