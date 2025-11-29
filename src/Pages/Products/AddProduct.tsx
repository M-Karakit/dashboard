import axios from "axios";
import { useNavigate } from "react-router-dom"
import ProductForm from "../../components/ProductForm/ProductForm";

const AddProduct = () => {
    const navigate = useNavigate();

    const handleSubmit = async(data: {name: string, price: string, image: File}) => {
        const token = localStorage.getItem("token");
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('price', data.price.toString());
        formData.append('image', data.image);
        await axios.post("https://dashboard-i552.onrender.com/api/items", formData, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept" : "application/json"
            }
        })
        navigate("/dashboard")
    }
  return (
    <ProductForm mode="add" onSubmit={handleSubmit} />
  )
}

export default AddProduct
