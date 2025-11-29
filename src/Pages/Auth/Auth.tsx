import { Outlet } from 'react-router-dom'
import styles from './Auth.module.css'

const Auth = () => {
  return (
    <div className={styles.authContainer}>
      <Outlet />
    </div>
  )
}

export default Auth
