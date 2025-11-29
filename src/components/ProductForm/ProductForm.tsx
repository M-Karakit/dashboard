import { Button, Col, Container, Form, Image, InputGroup, Row } from 'react-bootstrap'
import styles from './ProductForm.module.css'
import type { ProductFormProps } from '../../interfaces/Products/Products'
import { useNavigate } from 'react-router-dom'
import { useState, type FormEvent } from 'react'


const ProductForm = ({mode, initialData, onSubmit}: ProductFormProps) => {
    const navigate = useNavigate();
    const [name, setName] = useState(initialData?.name || '');
    const [price, setPrice] = useState(initialData?.price || '');
    const [image, setImage] = useState<File | null>(null)
    const [imagePreview, setImagePreview] = useState(initialData?.image_url || null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setImage(file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault();
        const data = {name, price, image: image}
        await onSubmit(data)
    }
  return (
    <Container className={`pt-4 pb-5 vh-100 ${styles.container}`}>
        <Button onClick={() => navigate('/dashboard')} className={`border rounded-circle bg-transparent d-flex justify-content-center align-items-center ${styles.btn}`}>
            <Image src="/assets/imgs/arrow.svg" />
        </Button>
        <h1 className={`${styles.title}`}>{mode === 'add' ? 'ADD NEW ITEM' : 'EDIT ITEM'}</h1>
        <Form onSubmit={handleSubmit} className='fluid'>
            <Row className={`${styles.row} g-0`}>
                <Col className={`${styles.left} w-100 p-0 d-flex flex-column`}>
                    <Form.Group>
                        <Form.Label className={`${styles.lable} mb-3`}>Name</Form.Label>
                        <Form.Control
                            className={`${styles.input}`}
                            type="text"
                            placeholder="Enter The Product Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </Form.Group>
                    <Form.Group className="">
                        <Form.Label className={`${styles.lable} mb-3`}>Price</Form.Label>
                        <Form.Control
                            className={`${styles.input}`}
                            type="number"
                            placeholder="Enter The Product Price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </Form.Group>
                </Col>
                <Col className='p-0 h-100'>
                    <Form.Group>
                        <Form.Label className={`${styles.lable} mb-3`}>Image</Form.Label>
                        <InputGroup className='flex-grow-1'>
                            <InputGroup.Text as="label" htmlFor="image" className={`${styles.fileIcon} w-100 d-flex justify-content-center p-0`}>
                                {imagePreview ? (
                                        <>
                                            <Image 
                                                className={`${styles.prevImage} h-100`}
                                                src={imagePreview} 
                                                alt={name} 
                                            />
                                        </>
                                    ) : (
                                        <Image src='/assets/imgs/Upload icon.svg'/>
                                    )}
                            </InputGroup.Text>
                            <Form.Control 
                                id="image"
                                className={`${styles.fileInput}`}
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>
            </Row>
            <div className="d-flex justify-content-center">
                <Button type="submit" className={`${styles.saveBtn} border-0 d-flex justify-content-center align-items-center`}>Save</Button>
            </div>
        </Form>
    </Container>
  )
}

export default ProductForm
