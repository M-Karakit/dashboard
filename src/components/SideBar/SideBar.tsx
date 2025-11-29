import { Button, Image, Nav } from 'react-bootstrap';
import type { SideBarProps } from '../../interfaces';
import styles from './SideBar.module.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SideBar = ({logo, menu = []}: SideBarProps) => {
  const navigate = useNavigate();

  const getUserProfile = () => {
    const stored = localStorage.getItem("userProfile");
    if (stored) {
      return JSON.parse(stored);
    }
    return { name: "User", avatar: "/assets/imgs/avatar.webp" };
  };

  const userProfile = getUserProfile();

  const isActive = (itemPath: string) => {
    if (location.pathname === '/dashboard' && itemPath === '/dashboard/products') {
      return true;
    }
    return location.pathname === itemPath;
  };

  const logout = () => {
    axios.post("https://dashboard-i552.onrender.com/api/logout", null, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
    .then(res => {
      console.log(res.data);
      localStorage.removeItem('token');
      navigate('/');
    })
  }
  return (
    <div className={`${styles.sideBar} ${styles.padding} d-flex flex-column align-items-center p-0 vh-100 w-100 text-center`}>
      <div className={`${styles.logo}`}>
        <Image src={logo} alt="Logo" />
      </div>
      <div>
        <div>
            <Image src={userProfile.avatar} alt="User Avatar" className={`${styles.avatar} rounded-circle`} />
        </div>
        <h2 className={styles.userName}>{userProfile.name}</h2>
      </div>
      <Nav className="d-flex flex-column w-100 gap-2 flex-grow-1">
        {menu.map((item, index) => (
            <Nav.Link key={index} as={Link} to={item.path} className={`${styles.navLink} ${isActive(item.path)? styles.active : ''}  d-flex justify-content-center align-items-center gap-2`}>
              <Image src={item.icon} alt={item.name} className={styles.menuIcon} />
              <p className='m-0'>{item.name}</p>
            </Nav.Link>
        ))}
        <Button onClick={logout} className={`${styles.logoutBtn} mt-auto bg-transparent border-0 d-flex justify-content-center align-items-center gap-4`}>
          Logout
          <Image src="/assets/imgs/sign-out-icon.svg" alt="Logout" className={styles.menuIcon} />
        </Button>
      </Nav>
    </div>
  )
}

export default SideBar
