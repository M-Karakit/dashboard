import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import type { ShowProductProps } from "../../interfaces/Products/Products";
import axios from "axios";
import { Button, Container, Image } from "react-bootstrap";
import { showProductData } from "../../Data/Product/Product";
import style from './ShowProduct.module.css'
const ShowProduct = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState<ShowProductProps | null>(null)
    const [imgSrc, setImgSrc] = useState('')

    useEffect(() => {
        const showProduct = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                })
                setProduct(response.data);
                setImgSrc(response.data.image_url);
            } catch (error) {
                console.error("Error show product: ", error);
            }
        }
        showProduct()
    }, [id])

    if (!product) return <div className="d-flex justify-content-center mt-5 fs-1">Loading...</div>
  return (
    <Container className={`${style.container} pt-4 pb-5 w-100 vh-100`}>
      <Button className={`border rounded-circle bg-transparent d-flex justify-content-center align-items-center ${style.btn}`} onClick={() => navigate('/dashboard')}><Image src="/assets/imgs/arrow.svg"/></Button>
      <h1 className={style.name}>{product?.name}</h1>
      <div className={`d-flex justify-content-center ${style.image}`}>
        <Image src={imgSrc} alt={product?.name} onError={() => setImgSrc('/assets/imgs/image 1.png')}/>
      </div>
      <div>
        <div className={`d-flex justify-content-between ${style.marginBottom}`}>
          <p className={`${style.dataText} m-0 p-0`}>
            <span>{showProductData.price}</span>
            <span className={style.value}>${product?.price}</span>
          </p>
          <p className={`${style.dataText} m-0 p-0`}>
            <span>{showProductData.added_at}</span>
            <span className={style.value}>{new Date(product?.created_at).toLocaleDateString()}</span>
          </p>
        </div>
        <div className="d-flex justify-content-center">
          <p className={`${style.dataText} m-0 p-0`}>
            <span>{showProductData.updated_at}</span>
            <span className={style.value}>{new Date(product?.updated_at).toLocaleDateString()}</span>
          </p>
        </div>
      </div>
    </Container>
  )
}

export default ShowProduct
