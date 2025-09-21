import axios from 'axios';
import React from 'react';
import { useState } from 'react';
import { Button, Card, CardBody, CardImg, CardText, CardTitle, Col, Container, Form, Input, Label, Row } from 'reactstrap';
import AdminNav from '../CommonComponents/AdminNav';
import { useEffect } from 'react';

const Product = () => {
    const [catdt, setCatdt] = useState([]);
    const [priceRange, setPriceRange] = useState({ min: 0, max: 10000000 });
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [prodt, setProdt] = useState([]);
    const [filterProduct, setFilterProduct] = useState([]);

    const GetCat = async () => {
        try {
            const catData = await axios.get(`http://localhost:5000/usercategory/getcategory`);
            console.log(catData.data.categories);
            if (catData.data.sts === 0) {
                setCatdt(catData.data.categories);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleCategoryChange = (catId) => {
        setSelectedCategories(prev => {
            if (prev.includes(catId)) {
                return prev.filter(id => id !== catId);//remove category id if already Exist
            } else {
                return [...prev, catId]
            }
        })
        console.log(selectedCategories);
    }


    const GetPro = async () => {
        try {
            const ProData = await axios.get(`http://localhost:5000/userproduct/getproducts`);
            console.log(ProData.data.products);
            if (ProData.data.sts === 0) {
                setProdt(ProData.data.products);
                setFilterProduct(ProData.data.products);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const filterProductData = () => {
        const filtered = prodt.filter((product) => {
            const withinPriceRange = product.product_sale_price >= priceRange.min && product.product_sale_price <= priceRange.max
            const inselectedCategory = selectedCategories.length === 0 || selectedCategories.includes(product.pro_cat._id)// check if product cat is selected
            return withinPriceRange && inselectedCategory
        })
        setFilterProduct(filtered)
    }

    useEffect(() => {
        GetCat();
        GetPro();
    }, []);

    useEffect(() => {
        filterProductData();
    }, [priceRange, selectedCategories, prodt]);


    const isSaleActive = (pro) => {
        const SaleStartDate = new Date(pro.product_sale_Start_Date);
        const SaleEndDate = new Date(pro.product_sale_End_Date);
        const CurrentDate = new Date();

        return CurrentDate >= SaleStartDate && CurrentDate <= SaleEndDate;
    }

    return (
        <div>
            <AdminNav />
            <Container fluid>
                <Row>
                    <Col md='2' lg='2'>
                        <h5>Category Name</h5>
                        {
                            catdt.map(cat => (
                                <Form key={cat._id}>
                                    <Input type='checkbox' onChange={() => handleCategoryChange(cat._id)} />
                                    {cat.cat_name}
                                </Form>
                            ))
                        }
                        <hr />
                        <h5>Filter by Price</h5>
                        <Label>Min: ₹{priceRange.min}</Label>
                        <Input type='range' min={0} max={3000} value={priceRange.min}
                            onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })} />
                        <Label>Max: ₹{priceRange.max}</Label>
                        <Input type='range' min={3000} max={100000} value={priceRange.max}
                            onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })} />
                    </Col>

                    <Col md='10' lg='10' className='mt-5'>
                        <Row>
                            {
                                filterProduct.map((pro) => (
                                    <Col md='3' lg='3' className='mb-5' key={pro._id}>
                                        <Card className='position-relative' color='light'>
                                            <CardImg top width={"100%"} src={`http://localhost:5000/products/${pro.product_thumb}`} alt='Product Name' height={170} />
                                            <CardBody>
                                                <CardTitle tag={"h5"} style={{
                                                    height: "3em",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                    display: '-webkit-box',
                                                    weblitLineClamp: 2,
                                                    WebkitBoxOrient: "vertical"
                                                }}>{pro.product_name}</CardTitle>
                                                <CardText>
                                                    {
                                                        isSaleActive(pro) && (pro.product_sale_price) ?
                                                            (
                                                                <>
                                                                    <span style={{ textDecoration: "line-through" }}>₹{pro.product_org_price}</span>&nbsp;
                                                                    <span className='text-danger ml-2' style={{ fontWeight: "bold" }}>₹{pro.product_sale_price}</span>
                                                                </>
                                                            )
                                                            :
                                                            (
                                                                <>
                                                                    <span style={{ textDecoration: "line-through" }}>₹{pro.product_org_price}</span>&nbsp;
                                                                    <span className='text-danger ml-2' style={{ fontWeight: "bold" }}>₹{pro.product_sale_price}</span>
                                                                </>
                                                           )
                                                    }

                                                </CardText>
                                                <Button color='danger' className='btn btn-sm'>Add To Card</Button>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                ))
                            }

                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Product;
