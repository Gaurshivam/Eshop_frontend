import React, { useEffect, useState } from 'react';
import AdminNav from '../CommonComponents/AdminNav';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../CommonComponents/ErrorMessage';
import axios from 'axios';

const AddCategory = () => {
    const navigate = useNavigate();
    const [viewCatdt, setViewcCatdt] = useState([]);
    const [showToast, setShowToast] = useState(false);
    const [msg, setMsg] = useState("");

    const [formData, setFormData] = useState(new FormData());
    const [file, setFile] = useState(null);

    const aid = localStorage.getItem('aid');
    const aemail = localStorage.getItem('aemail');
    const aname = localStorage.getItem('aname');
    const token = localStorage.getItem('token');

    const getCat = async ()=>{
        try {
            const result = await axios.get("http://localhost:5000/admincategory/getcat");
            // console.log(result.data.cat);
            setViewcCatdt(result.data.cat);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        if (token === null) {
            navigate('/');
        }else{
            getCat();
        }
    })

    

    const handleInputChange = async (e) =>{
        const {name,value} = e.target;
        setFormData((PrevFormData)=>{
            const newFormData = new FormData();
            newFormData.append(name,value);
            return newFormData;
        })
    }
    const handleFileChange = async (e) =>{
        setFile(e.target.files[0])
    }


    const Addcat = async (e) =>{
        if (file) {
            formData.append('cat_img',file)
            // console.log(formData)
           try {
         const res = await axios.post("http://localhost:5000/admincategory/addcategory",formData)
            if(res.data.sts===0){
                setMsg(res.data.msg);
            }else{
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

     const deleteData = async(id)=>{
        try {
            const deleteDT = await axios.delete(`http://localhost:5000/admincategory/delcat/${id}`);
            // console.log(deleteDT);
            getCat();
            if(deleteDT.data.sts===0){
                setMsg(deleteDT.data.msg);
            }else{
                setMsg("Category is not deleted");
            }
            console.log(deleteDT)
            setShowToast(true);
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div>
          <ErrorMessage showToast={showToast} msg={msg} />
            <AdminNav />
            <div className='container'>
                <div className='row mt-5'>
                    <div className='col-md-4 col-sm-12 align-self-center'>
                        <div className='card'>
                            <div className='card-header bg-primary text-white text-center'>
                                <h5>Add Category</h5>
                            </div>
                            <div className='card-body'>
                                <div className='mb-3'>
                                    <label htmlFor='cat_name' className='form-label'>Product Category</label>
                                    <input type='text' className='form-control' id='cat_name' name='cat_name' 
                                    placeholder='Enter Category' onChange={handleInputChange} />
                                </div>
                                <div className='mb-3'>
                                    <label htmlFor='cat_img' className='form-label'>Image Category</label>
                                    <input type='file' className='form-control' id='cat_img' name='cat_img'
                                        onChange={handleFileChange}
                                    />
                                </div>
                                <div className='mb-3'>
                                    <input type='button' className='form-control btn btn-primary'  name='Add_cat'
                                        value={"Add Category"} onClick={Addcat}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-8 col-sm-12'>
                    <table className='table table-striped border'>
                        <thead>
                            <tr className='bg-primary text-white'>
                                <th scope='col'>#</th>
                                <th scope='col'>Category Name</th>
                                <th scope='col'>Category Image</th>
                                <th scope='col'>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                viewCatdt.map((item,i)=>(
                                    <tr key={i}>
                                        <td>{i+1}</td>
                                        <td>{item.cat_name}</td>
                                        <td>
                                            <img src={`http://localhost:5000/categories/${item.cat_img}`} style={{width:'100px'
                                            ,mixBlendMode:"multiply"}}/>
                                        </td>
                                        <td><span>
                                            <button className='btn btn-success mx-2'>Edit</button>
                                            <button className='btn btn-danger' onClick={()=>{deleteData(item._id)}}>Delete</button>
                                        </span></td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddCategory;
