import React, { useEffect, useState } from 'react';
import AdminNav from '../CommonComponents/AdminNav';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../CommonComponents/ErrorMessage';
import axios from 'axios';

const AddProduct = () => {
    const navigate = useNavigate();
    const [viewCatdt, setViewcCatdt] = useState([]);
    const [showToast, setShowToast] = useState(false);
    const [msg, setMsg] = useState("");

    const aid = localStorage.getItem('aid');
    const aemail = localStorage.getItem('aemail');
    const aname = localStorage.getItem('aname');
    const token = localStorage.getItem('token');

    const getCat = async () => {
        try {
            const result = await axios.get("http://localhost:5000/admincategory/getcat");
            // console.log(result.data.cat);
            setViewcCatdt(result.data.cat);
        } catch (error) {
            console.error(error);
        }
    }

    const [formData, setFormData] = useState(new FormData());
    const [file, setFile] = useState(null);

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        formData.set(name, value)
    }

    const handleFileChange = async (e) => {
        setFile(e.target.files[0])
    }

    useEffect(() => {
        if (token === null) {
            navigate('/');
        } else {
            getCat();
        }
    }, [])

    const AddPro = async (e) => {
        if (file) {
            formData.append('product_thumb', file)
            // console.log(formData)
            try {
                const res = await axios.post("http://localhost:5000/adminproduct/addproduct", formData)
                if (res.data.sts === 0) {
                    setMsg(res.data.msg);
                } else {
                    setMsg("File Upload Failed");
                }
                console.log(res)
                setShowToast(true);
                setTimeout(() => {
                    setShowToast(false);
                }, 3000);
            } catch (error) {
                console.error(error);
            }
        } else {
            setShowToast(true);
            setMsg("Please Select File");
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
        }
    }


    return (
        <div>
            <ErrorMessage showToast={showToast} msg={msg} />
            <AdminNav />
            <div className='container'>
                <div className='row mt-5'>
                    <div className='col-md-12 col-sm-12 align-self-center'>
                        <div className='card'>
                            <div className='card-header bg-primary text-white text-left'>
                                <h5>Add Category</h5>
                            </div>

                            <div className='card-body'>
                                <div className='row mb-3'>
                                    <div className='col-sm-4 col-md-4'>
                                        <label htmlFor='pro_cat' className='form-label'>Product Category</label>
                                        <select className='form-control' id='pro_cat' name='pro_cat' onChange={handleInputChange}>
                                            <option>Select Category</option>
                                            {
                                                viewCatdt.map((item, i) => (
                                                    <option key={i} value={item._id}>{item.cat_name}</option>
                                                ))
                                            }
                                        </select>
                                    </div>

                                    <div className='col-sm-4 col-md-4' >
                                        <label htmlFor='product_name' className='form-label'>Product Name</label>
                                        <input type='text' className='form-control' id='product_name' name='product_name'
                                            placeholder='Enter Product Name' onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className='col-sm-4 col-md-4' >
                                        <label htmlFor='product_thumb' className='form-label'>Product Thumbnail</label>
                                        <input type='file' className='form-control' id='product_thumb' name='product_thumb'
                                            placeholder='Enter Product Thumbnail' onChange={handleFileChange}
                                        />
                                    </div>
                                </div>

                                     <div className='row mb-3'>
                                    <div className='col-sm-5 col-md-5' >
                                        <label htmlFor='product_short_desc' className='form-label'>Product Short Description</label>
                                        <textarea className='form-control' id='product_short_desc' name='product_short_desc'
                                            placeholder='Enter Product Short Description' onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className='col-sm-7 col-md-7' >
                                        <label htmlFor='product_long_desc' className='form-label'>Product Long Description</label>
                                        <textarea className='form-control' id='product_long_desc' name='product_long_desc'
                                            placeholder='Enter Product Long Description' onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                                <div className='row mb-3'>
                                    <div className='col-sm-3 col-md-3' >
                                        <label htmlFor='product_org_price' className='form-label'>Product Price</label>
                                        <input type='text' className='form-control' id='product_org_price' name='product_org_price'
                                            placeholder='Enter Product Price' onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className='col-sm-3 col-md-3' >
                                        <label htmlFor='product_sale_price' className='form-label'>Product Sale Price</label>
                                        <input type='text' className='form-control' id='product_sale_price' name='product_sale_price'
                                            placeholder='Enter Product Sale Price' onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className='col-sm-3 col-md-3' >
                                        <label htmlFor='product_sale_Start_Date' className='form-label'>Product Sale Start Date</label>
                                        <input type='date' className='form-control' id='product_sale_Start_Date' name='product_sale_Start_Date'
                                            placeholder='Enter Product Sale Start Date' onChange={handleInputChange}
                                        />
                                    </div>

                                    <div className='col-sm-3 col-md-3' >
                                        <label htmlFor='product_sale_End_Date' className='form-label'>Product Sale End Date</label>
                                        <input type='date' className='form-control' id='product_sale_End_Date' name='product_sale_End_Date'
                                            placeholder='Enter Product Sale End Date' onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                           
                                <div className='row mb-3 text-left'>
                                    <input type='button' className='form-control btn btn-primary ' name='add_product'
                                        value={"Add Product"} onClick={AddPro} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddProduct;
