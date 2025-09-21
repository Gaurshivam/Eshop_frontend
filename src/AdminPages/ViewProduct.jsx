import React from 'react';
import { useState } from 'react';
import ErrorMessage from '../CommonComponents/ErrorMessage';
import AdminNav from '../CommonComponents/AdminNav';
import axios from 'axios';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ViewProduct.module.css'

const ViewProduct = () => {
    const navigate = useNavigate();

    const [selectedStatus, setSelectedStatus] = useState('');
    const [searchproduct, setSearchproduct] = useState('');
    const [selectedRows, setSelectedRows] = useState([]);
    const [prodt, setProdt] = useState([]);
    const [showToast, setShowToast] = useState(false);
    const [msg, setMsg] = useState("");
    const [isModelOpen, setIsModelOpen] = useState(false);

    const [selectedProductId, setSelectedProductId] = useState(null);
    const [files, setFiles] = useState([]);

    const aid = localStorage.getItem('aid');
    const aemail = localStorage.getItem('aemail');
    const aname = localStorage.getItem('aname');
    const token = localStorage.getItem('token');

    const GetData = async () => {
        try {
            const res = await axios.get("http://localhost:5000/adminproduct/viewproducts")
            console.log(res);
            if (res.data.sts === 0) {
                setMsg(res.data.msg);
                setProdt(res.data.response)
                console.log(res);
                setShowToast(true);
                setTimeout(() => {
                    setShowToast(false);
                }, 3000);
            } else {
                setMsg("No product Found");
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (token === null) {
            navigate('/');
        } else {
            GetData();
        }
    }, [])

    const HandleCheckboxChange = async (productId) => {
        setSelectedRows((prevselectedRows) => {
            if (prevselectedRows.includes(productId)) {
                return prevselectedRows.filter((id) => id !== productId);
            } else {
                return [...prevselectedRows, productId];
            }
        })
    }

    const HandleChangeStatus = async (newStatus) => {
        try {
            const result = await axios.post("http://localhost:5000/adminproduct/changestatus",
                {
                    productIds: selectedRows,
                    newStatus: newStatus
                }
            );
            console.log(result)
            setMsg(result.data.msg);
            setShowToast(true);
            setSelectedRows([]);
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
            GetData();
        } catch (error) {
            console.log(error);
        }
    }

    const DeleteProductData = async () => {
        try {
            const deleteprod = await axios.post(`http://localhost:5000/adminproduct/deletepro`,
                {
                    productIds: selectedRows
                }
            );
            if (deleteprod.data.sts === 0) {
                setMsg(deleteprod.data.msg);
                console.log(deleteprod)
                setShowToast(true);
                setTimeout(() => {
                    setShowToast(false);
                }, 3000);
                GetData();
            } else {
                setMsg("Product is not deleted");
            }

        } catch (error) {
            console.log(error)
        }
    }

    const Deletepro = async (productId) => {
        try {
            const singlePro = await axios.delete(`http://localhost:5000/adminproduct/deleteproduct/${productId}`);
            console.log(singlePro);
            GetData();
            if (singlePro.data.sts === 0) {
                setMsg(singlePro.data.msg);
                console.log(singlePro)
                setShowToast(true);
                setTimeout(() => {
                    setShowToast(false);
                }, 3000);

            } else {
                setMsg("Product is not deleted");
            }

        } catch (error) {
            console.log(error)
        }
    }

    const OpenModel = (productId) => {
        setIsModelOpen(true);
        setSelectedProductId(productId);

    }

    const CloseModel = () => {
        setIsModelOpen(false);
        setFiles([]);
    }

    const handleFileChanges = (e) => {
        setFiles(e.target.files);
    }

    const handleUplaodImages = async () => {
        const formData = new FormData();
        for (const file of files) {
            formData.append('images', file)
        }
        formData.append('productId', selectedProductId);
        try {
            const prdt = await axios.post(`http://localhost:5000/adminproduct/uploadimages/${selectedProductId}`,
                formData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' }
                }
            )
            console.log("upload", prdt);
            setShowToast(true);
            setMsg(prdt.data.msg);
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
            CloseModel();
            GetData();
        } catch (error) {
            console.log(error);
            setShowToast(true);
            setMsg("failed");
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
            CloseModel();
            GetData();
        }
    }
    return (
        <div>
            <ErrorMessage showToast={showToast} msg={msg} />
            <AdminNav />
            <div className='container'>
                <div className='row mt-5'>
                    <div className='col-md-12 col-sm-12'>
                        <table className='table table-striped border'>
                            <thead>
                                <tr className='bg-primary text-white'>
                                    <th scope='col'>#</th>
                                    <th scope='col'>Product Image</th>
                                    <th scope='col'>Product Name</th>
                                    <th scope='col'>Category</th>
                                    <th scope='col'>Price</th>
                                    <th scope='col'>Status</th>
                                    <th scope='col' colSpan={2}>Action</th>

                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colSpan={2}>
                                        <select name='pro_sts' className='form-control' onChange={(e) => {
                                            setSelectedStatus(e.target.value)
                                        }}>
                                            <option value="" >All</option>
                                            <option value="Pending" >Pending</option>
                                            <option value="Enable" >Enable</option>
                                            <option value="Disable" >Disable</option>
                                        </select>
                                    </td>
                                    <td colSpan={5}>
                                        <input type='text' className='form-control' placeholder='Search Product'
                                            onChange={(e) => { setSearchproduct(e.target.value) }} />
                                    </td>
                                    <td ></td>
                                </tr>
                                {
                                    prodt.filter(product => (product.product_status === selectedStatus || !selectedStatus) &&
                                        (searchproduct === '' || product.product_name.toLowerCase().includes(searchproduct.toLowerCase())
                                        ))
                                        .map((pro, i) => (
                                            <tr key={i}>
                                                <td>
                                                    <input type='checkbox' checked={selectedRows.includes(pro._id)}
                                                        onChange={() => HandleCheckboxChange(pro._id)} />
                                                    {i + 1}
                                                </td>
                                                <td>
                                                    <img src={`http://localhost:5000/products/${pro.product_thumb}`} width={100} 
                                                        style={{mixBlendMode:"multiply"}}
                                                    />
                                                </td>
                                                <td>{pro.product_name}</td>
                                                <td>{pro.category}</td>
                                                <td>{pro.product_sale_price}</td>
                                                <td>{pro.product_status}</td>
                                                <td><button className='btn btn-danger' onClick={() => Deletepro(pro._id)}>Delete</button></td>
                                                <td >
                                                    <button className='btn btn-success' onClick={() => OpenModel(pro._id)}>Upload Image</button>
                                                </td>
                                            </tr>
                                        ))
                                }
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan={7}>
                                        <button className='btn btn-sm btn-outline-primary' onClick={() => HandleChangeStatus("Pending")}>Pending</button>&nbsp;
                                        <button className='btn btn-sm btn-outline-success' onClick={() => HandleChangeStatus("Enable")}>Enable</button>&nbsp;
                                        <button className='btn btn-sm btn-outline-danger' onClick={() => HandleChangeStatus("Disable")}>Disable</button>
                                    </td>
                                    <td >
                                        <button className='btn btn-outline-danger' onClick={() => DeleteProductData()}>Remove</button>
                                    </td>
                                </tr>

                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>

            {
                isModelOpen && (
                    <div className={styles.model}>
                        <span className={styles.closebtn} onClick={CloseModel}>&times;</span>
                        <input type='file' multiple onChange={handleFileChanges} />
                        <button className='btn btn-primary' onClick={handleUplaodImages}>Upload</button>
                    </div>
                )
            }
        </div>
    );
}

export default ViewProduct;
