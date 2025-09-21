import React, { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';

const ErrorMessage = ({ showToast, msg }) => {
    const notify = () => {
        toast.info(msg, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            theme: "dark",
        })
    }

    useEffect(() => {
        if (showToast) {
            notify();
        }
    }, [showToast]);

    return (
        <div>
            <ToastContainer />
        </div>
    );
}

export default ErrorMessage;
