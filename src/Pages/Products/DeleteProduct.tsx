import { Button } from 'react-bootstrap';
import styles from './DeleteProduct.module.css';
import { deleteProductData } from '../../Data/Product/Product';
import type { DeleteProductProps } from '../../interfaces/Products/Products';
import axios from 'axios';

const DeleteProduct = ({ onClose, productId }: DeleteProductProps) => {
  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`https://dashboard-i552.onrender.com/api/items/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      onClose();
      window.location.reload();
      } catch (error) {
      console.error("Error deleting product: ", error);
    }
  };
  return (
    <div className={`${styles.container} d-flex justify-content-center align-items-center p-0 m-0 vw-100 vh-100`}>
      <div className={`${styles.content} text-center`}>
        <p className={`${styles.title}`}>{deleteProductData.title}</p>
        <div className={`d-flex justify-content-between gap-4 ${styles.btns}`}>
          {deleteProductData.buttons.map((button, index) => (
            <Button key={index} className={`${styles.btn} border-0 d-flex justify-content-center align-items-center`} onClick={index === 0 ? handleDelete : onClose}>
                {button.text}
            </Button>
        ))}
        </div>
      </div>
    </div>
  )
}

export default DeleteProduct
