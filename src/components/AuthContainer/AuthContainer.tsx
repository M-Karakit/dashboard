import { Container, Image } from "react-bootstrap"
import type { AuthContainerProps } from "../../interfaces"
import styles from "./AuthContainer.module.css"
import { Link } from "react-router-dom"

const AuthContainer = ({logo, title, subtitle, children, footerText, footerLink}: AuthContainerProps) => {
  return (
      <Container className={`${styles.padding} d-flex flex-column justify-content-center align-items-center ${styles.backGround} p-0 ${styles.radius20} ${styles.width} ${styles.shadow}`}>
            <div className="text-center">
              <Image src={logo} alt="Logo" className={styles.logo} />
              <h1 className={styles.title}>{title}</h1>
              <p className={styles.subtitle}>{subtitle}</p>
            </div>
            <div className="w-100">
              {children}
            </div>
            <div className={`${styles.footer} text-center`}>
              <p className={`${styles.footerText} m-0`}>
                {footerText}
                <Link to={footerLink.href} className={styles.footerLink}>
                  {footerLink.text}
                </Link>
              </p>
            </div>
      </Container>
  )
}

export default AuthContainer
