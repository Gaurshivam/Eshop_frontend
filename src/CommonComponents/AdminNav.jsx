import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from './ErrorMessage';

const AdminNav = () => {
    const navigate = useNavigate();
    const aid = localStorage.getItem('aid')
    const aname = localStorage.getItem('aname');
    const aemail = localStorage.getItem('aemail');
    const token = localStorage.getItem('token');

    const [tokendt, setTokendt] = useState({
        token
    })
    const [showToast, setShowToast] = useState(false);
    const [msg, setMsg] = useState("");

    const logout = async () => {
        const res = await axios.post("http://localhost:5000/adminloginapi/logout", tokendt);
        if (res.data.logoutsts === 0) {
            localStorage.removeItem('token');
            localStorage.removeItem('aid');
            localStorage.removeItem('aname');
            localStorage.removeItem('aemail');
            navigate('/')
        } else {
            setShowToast(true);
            setMsg(res.data.msg);
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
        }
    }
    return (
        <>
         <ErrorMessage showToast={showToast} msg={msg} />
        <nav className="navbar navbar-expand-lg bg-body-tertiary" >
            <div className="container-fluid">
                <a className="navbar-brand " href="#">Info18sk</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="/adminhome">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link active" href="#">About</a>
                        </li>
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle  active " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Product
                            </a>
                            <ul className="dropdown-menu">
                                <li><a className="dropdown-item " href="/addcategory">Add Category</a></li>
                                <li><a className="dropdown-item " href="/addproduct">Add Product</a></li>
                                <li><a className="dropdown-item " href="/viewproduct">View Product</a></li>
                                <li><a className="dropdown-item " href="/product">User Product</a></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link active" href="/contactus">Contact Us</a>
                        </li>
                        <button className='btn btn-danger p-0'>
                        <li className="nav-item dropdown">
                            
                                <a className="nav-link dropdown-toggle  active " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                {aname}
                            </a>
                           
                            <ul className="dropdown-menu">
                                <li><a className="dropdown-item" href="#">Edit Profile</a></li>
                                <li><a className="dropdown-item" href="/adminchangepass">Change Password</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#" onClick={logout}>Logout</a></li>
                            </ul>
                        </li>
                         </button>
                    </ul>
                </div>
            </div>
        </nav>
        </>
    );
}

export default AdminNav;
