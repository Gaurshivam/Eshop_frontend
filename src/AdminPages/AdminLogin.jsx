import React, { useState } from 'react';
import ErrorMessage from '../CommonComponents/ErrorMessage';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [showToast, setShowToast] = useState(false);
    const [msg, setMsg] = useState("");

    const navigate = useNavigate();

    const [logindt, setLogindt] = useState({
        admin_email: '',
        admin_pass: ''
    });

    const HandleInputChange = (e) => {
        const { name, value } = e.target
        setLogindt({
            ...logindt,
            [name]: value
        })
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/adminloginapi/adminlogin", logindt);
            if (res.data.sts === 0) {
                // console.log(res);
                localStorage.setItem('aid', res.data.aid);
                localStorage.setItem('aname', res.data.aname);
                localStorage.setItem('aemail', res.data.aemail);
                localStorage.setItem('token', res.data.token);
                navigate('/adminhome')
            } else {
                setShowToast(true);
                setMsg(res.data.msg);
                setTimeout(() => {
                    setShowToast(false);
                }, 3000);
            }
        } catch (error) {
            console.error('error', error);

        }


    }
    return (
        <div>
            <ErrorMessage showToast={showToast} msg={msg} />
            <div className='container'>
                <div className='row justify-content-center mt-5'>
                    <div className='col-md-4 col-sm-4 align-self-center'>
                        <div className='card' >
                            <div className='card-header bg-success text-white text center'>
                                <h5>Admin Login</h5>
                            </div>
                            <div className='card-body'>
                                <div className='mb-3'>
                                    <label htmlFor='admin_email' className='form-label' >Admin Email</label>
                                    <input type='email' className='form-control' id='admin_email' name='admin_email'
                                        onChange={HandleInputChange} placeholder='Enter username' />
                                </div>
                            </div>
                            <div className='card-body'>
                                <div className='mb-3'>
                                    <label htmlFor='admin_pass' className='form-label' >Admin Password</label>
                                    <input type='password' className='form-control' id='admin_pass' name='admin_pass'
                                        onChange={HandleInputChange} placeholder='Enter password' />
                                </div>
                            </div>
                            <div className='mb-3 text-center'>
                            <a href='adminforgetpass' style={{textDecoration:"none"}}>Forget Password</a>
                            </div>
                             <div className='mb-3'>
                                <input type='button' className='form-control btn btn-success' name='admin_logi' value={"Login"} onClick={handleLogin} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminLogin;
