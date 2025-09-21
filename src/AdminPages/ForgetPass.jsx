import React, { useState } from 'react';
import ErrorMessage from '../CommonComponents/ErrorMessage';
import axios from 'axios';


const ForgetPass = () => {
    const [showToast, setShowToast] = useState(false);
    const [msg, setMsg] = useState("");
    const [resetpassdt, setResetpassdt] = useState({admin_email:''});
    

    const HandleInputChange = (e) => {
        const { name, value } = e.target
        setResetpassdt({
            ...resetpassdt,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/adminloginapi/sendresetlink',resetpassdt);
            if(res.data.sts===0){
                setMsg(res.data.msg);
            }else{
                setMsg(res.data.msg);
            }
            console.log(res)
            setShowToast(true);
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
        } catch (error) {
            console.error(error);
        }
    }
    return (
        <>
          <ErrorMessage showToast={showToast} msg={msg} />
            <div className='container'>
                <div className='row justify-content-center mt-5'>
                    <div className='col-md-4 col-sm-4 align-self-center'>
                        <div className='card' >
                            <div className='card-header bg-success text-white text center'>
                                <h5>Forget Password</h5>
                            </div>
                            <div className='card-body'>
                                <div className='mb-3'>
                                    <label htmlFor='admin_email' className='form-label' >Admin Email</label>
                                    <input type='email' className='form-control' id='admin_email' name='admin_email'
                                        onChange={HandleInputChange} placeholder='Enter your email' />
                                </div>
                            </div>
                            <div className='mb-3'>
                                <input type='button' className='form-control btn btn-success' name='send_link' value={"Send Reset Link"} onClick={handleSubmit} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ForgetPass;
