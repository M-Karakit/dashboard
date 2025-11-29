import { useNavigate, useParams } from "react-router-dom"
import ProductForm from "../../components/ProductForm/ProductForm"
import { useEffect, useState } from "react";
import axios from "axios";

const EditProduct = () => {
    const navigate = useNavigate();
    const {id} = useParams();
    const [initialData, setInitialData] = useState();

    useEffect(() => {
        const getProduct = async () => {
            const token = localStorage.getItem("token");
            const response = await axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            setInitialData(response.data);
        }
        getProduct();
    }, [id])

    const handleSubmit = async(data: {name: string, price: string, image: File}) => {
        const token = localStorage.getItem("token");
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('price', data.price.toString());
        if (data.image) {
            formData.append('image', data.image);
        }
        formData.append('_method', 'PUT');
        await axios.post(`https://dashboard-i552.onrender.com/api/items/${id}`, formData, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json",
            }
        })
        navigate("/dashboard")
    }
    if (!initialData) return <div className="d-flex justify-content-center fs-1 mt-5">Loading...</div>;
  return (
    <ProductForm mode="edit" initialData={initialData} onSubmit={handleSubmit}/>
  )
}

export default EditProduct
