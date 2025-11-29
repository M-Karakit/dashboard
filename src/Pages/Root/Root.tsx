import { Col, Container, Row } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import styles from './Root.module.css'
import SideBar from '../../components/SideBar/SideBar'
import { sideBarData } from '../../Data/SideBar/SideBar'

const Root = () => {
  return (
      <Container fluid  className={`fluid d-flex align-items-center m-0 p-0`}>
        <Row  className='w-100 g-0'>
          <Col  className={`${styles.sideBar} ${styles.maxW} p-0`}>
            <SideBar
              logo={sideBarData.logo}
              menu={sideBarData.menu}
            />
          </Col>
          <Col className={`${styles.mainContent} p-0 w-100`}>
            <Outlet />
          </Col>
        </Row>
      </Container>
  )
}

export default Root
