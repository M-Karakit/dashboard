import { Button, Card } from "react-bootstrap"
import type { ProductCardProps } from "../../interfaces/Products/Products"
import { useState } from "react"
import styles from './ProductCard.module.css'

const ProductCard = ({id, name, image, onEdit, onDelete, onClick}: ProductCardProps) => {
    const [hover, setHover] = useState(false)
    const [imgSrc, setImgSrc] = useState(image)

  return (
    <Card 
      className={`${styles.productCard} border-0`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onClick?.(id)}
    >
      <div className={styles.imageContainer}>
        <Card.Img src={imgSrc} alt={name} onError={() => setImgSrc('/assets/imgs/image 1.png')}/>
        {hover && (
          <div className={`${styles.overlay} d-flex flex-column text-center justify-content-center align-items-center`}>
            <h2 className={styles.productName}>{name}</h2>
            <div className='d-flex gap-2'>
              <Button 
                className={`${styles.editBtn} border-0`}
                onClick={(event) => {event.stopPropagation(); onEdit?.(id)}}
              >
                Edit
              </Button>
              <Button 
                className={`${styles.deleteBtn} border-0`}
                onClick={(event) => {event.stopPropagation(); onDelete?.(id)}}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}

export default ProductCard
