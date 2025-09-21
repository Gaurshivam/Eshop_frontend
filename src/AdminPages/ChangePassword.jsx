import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../CommonComponents/ErrorMessage';
import axios from 'axios';
import AdminNav from '../CommonComponents/AdminNav';

const ChangePassword = () => {
    const navigate = useNavigate();

    const aid = localStorage.getItem('aid')
    const aname = localStorage.getItem('aname');
    const aemail = localStorage.getItem('aemail');
    const token = localStorage.getItem('token');

    const [showToast, setShowToast] = useState(false);
    const [msg, setMsg] = useState("");

    const [cpassdt, setCpassdt] = useState({
        old_pass: '',
        admin_pass: '',
        admin_email: aemail
    });

    const HandleInputChange = (e) => {
        const { name, value } = e.target
        setCpassdt({
            ...cpassdt,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/adminloginapi/updatepass", cpassdt)
            console.log(res)
            setShowToast(true);
            if (res.data.cpasssts===0) {
                setMsg(res.data.msg);
            } else {
                setMsg(res.data.msg);
            }
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
        } catch (error) {
            console.error(error);

        }
    }

    useEffect(() => {
        if (token === null) {
            navigate('/')
        }
    })
    return (
        <div>
            <ErrorMessage showToast={showToast} msg={msg} />
            <AdminNav />
            <div className='container'>
                <div className='row justify-content-center mt-5'>
                    <div className='col-md-4 col-sm-4 align-self-center'>
                        <div className='card' >
                            <div className='card-header bg-success text-white text center'>
                                <h5>Chnage Password of {aemail}</h5>
                            </div>
                            <div className='card-body'>
                                <div className='mb-3'>
                                    <label htmlFor='old_pass' className='form-label' >Old Password</label>
                                    <input type='password' className='form-control' id='old_pass' name='old_pass'
                                        onChange={HandleInputChange} placeholder='Enter old password' />
                                </div>
                            </div>
                            <div className='card-body'>
                                <div className='mb-3'>
                                    <label htmlFor='admin_pass' className='form-label' >New Password</label>
                                    <input type='password' className='form-control' id='admin_pass' name='admin_pass'
                                        onChange={HandleInputChange} placeholder='Enter New password' />
                                </div>
                            </div>
                            <div className='mb-3'>
                                <input type='button' className='form-control btn btn-success' name='admin_cpass' value={"Change Password"} onClick={handleSubmit} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ChangePassword;
