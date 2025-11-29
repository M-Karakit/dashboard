import { Form, Container, Button, Image, Row, Col, Pagination } from "react-bootstrap"
import styles from './ListProducts.module.css'
import { searchInputData } from "../../Data/Product/Product"
import ProductCard from "../../components/ProductCard/ProductCard"
import { useState } from "react"
import { useLoaderData, useNavigate } from "react-router-dom"
import DeleteProduct from "./DeleteProduct"

interface Product {
  id: number
  name: string
  image_url: string
}

const ListProducts = () => {
  const loaderData = useLoaderData() as Product[] | undefined;
  const products = loaderData || [];
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const filteredProducts = products.filter(product => product.name.toLowerCase().includes(search.toLowerCase()))

  const handleSearch = (value: string) => {
    setSearch(value)
    setCurrentPage(1)
  }

  const productsPerPage = 8;
  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);



  const handleEdit = (id: number) => {
    navigate(`products/${id}/edit`)
  }

  const handleDelete = (id: number) => {
    setSelectedProductId(id);
    setShowDeleteModal(true);
  }

  const navigate = useNavigate()
  const handleClick = (id: number) => {
    navigate(`/dashboard/products/${id}`)
  }

  return (
    <>
    <Container className={`${styles.container} d-flex flex-column`}>
      <div className={`d-flex align-items-center border mx-auto w-100 mb-5 ${styles.searchInput}`}>
        <Form.Control
          className={`${styles.input} p-0 border-0`}
          type={searchInputData.type}
          placeholder={searchInputData.placeholder}
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <Button className="bg-transparent p-0 border-0">
          <Image src={searchInputData.icon} alt="search-icon"/>
        </Button>
      </div>
      <Button onClick={() => navigate('products/add')} className={`${styles.addBtn} ms-auto border-0 px-4`}>
        {searchInputData.btn}
      </Button>
      
      <Row className={`${styles.productsContainer}`}>
        {currentProducts.map(product => (
          <Col key={product.id}  className="p-0 m-0">
            <ProductCard
              id={product.id}
              name={product.name}
              image={product.image_url}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onClick={handleClick}
            />
          </Col>
        ))}
      </Row>

      <Pagination className={`${styles.paginationContainer} justify-content-center gap-1`}>
        <Pagination.Prev
          className="prev" 
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        />
        {totalPages > 3 ? (
          <>
            {currentPage > 2 && (
              <>
                <Pagination.Item onClick={() => setCurrentPage(1)}>1</Pagination.Item>
                {currentPage > 3 && <Pagination.Ellipsis disabled />}
              </>
            )}
            
            {[...Array(3)].map((_, index) => {
              const page = currentPage <= 2 ? index + 1 : 
                          currentPage >= totalPages - 1 ? totalPages - 2 + index :
                          currentPage - 1 + index;
              
              return (
                <Pagination.Item
                  key={page}
                  active={page === currentPage}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Pagination.Item>
              );
            })}
            
            {currentPage < totalPages - 1 && (
              <>
                {currentPage < totalPages - 2 && <Pagination.Ellipsis disabled />}
                <Pagination.Item onClick={() => setCurrentPage(totalPages)}>{totalPages}</Pagination.Item>
              </>
            )}
          </>
        ) : (
          [...Array(totalPages)].map((_, index) => (
            <Pagination.Item
              key={index + 1}
              active={index + 1 === currentPage}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))
        )}

        <Pagination.Next
          className="next" 
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        />
      </Pagination>
    </Container>
    {showDeleteModal && (
      <div className={`${styles.deleteContainer} p-0`}>
        <DeleteProduct onClose={() => setShowDeleteModal(false)} productId={selectedProductId} />
      </div>
    )}
    </>
  )
}

export default ListProducts
