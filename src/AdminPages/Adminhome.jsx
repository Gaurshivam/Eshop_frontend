import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNav from '../CommonComponents/AdminNav';
import './AdminHome.css'

const Adminhome = () => {
    const navigate = useNavigate();

    const aid = localStorage.getItem('aid')
    const aname = localStorage.getItem('aname');
    const aemail = localStorage.getItem('aemail');
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (token === null) {
            navigate('/')
        }
    })
    return (
        <div>
            <AdminNav aname={aname} />
            <div className='Container bg-dark m-0 p-5 text-white d-flex justify-content-center align-items-center position-relative'>
            <div className=' max-width: 50%'>
                <h3 className='fw-bold lh-1 fs-40 h3-font-size'>This is a E commerce Website</h3>
                <p>Lorem A BANDAI-style toy packaging box with original artwork and two-dimensional flat illustrations should be placed next to the computer screen.
                 A model packaging box with the character printed on it should be behind the figurine.</p>
                 <button className='btn btn-danger'>Explore More</button>
            </div>
            <div >
                <img className='w-100 h-auto' 
                src='../../assests/transparent-boots.png'/>
            </div>
            </div>
        </div>
    );
}

export default Adminhome;
