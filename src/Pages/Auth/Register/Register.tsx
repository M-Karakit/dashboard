import axios from "axios"
import AuthContainer from "../../../components/AuthContainer/AuthContainer"
import Form from "../../../components/Form/Form"
import { signupData } from "../../../Data/AuthData/AuthData"
import type { SignUpInterface } from "../../../interfaces"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const Register = () => {
  const [data, setData] = useState({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      profileImage: {},
  })

  const navigate = useNavigate();

  useEffect(() => {
    if (data.firstName != ""){
      axios.post("https://dashboard-i552.onrender.com/api/register", data, {
        headers: {
          "Accept": "application/json",
          "Content-Type": "multipart/form-data"
        }
      })
      .then(res => {
        console.log(res.data)
        localStorage.setItem("token", res.data.data.token)
        localStorage.setItem("userProfile", JSON.stringify({
        name: `${res.data.data.user.user_name}`,
        avatar: res.data.data.user?.profile_image_url || "/assets/imgs/avatar.webp"
    }))
        navigate("/dashboard")
      })
      .catch(err => console.log(err))
      }
  }, [data, navigate])

  const handleData = (data: SignUpInterface) => {
          setData(data)
      }
  return (
    <div>
      <AuthContainer
        logo={signupData.logo}
        title={signupData.title}
        subtitle={signupData.subtitle}
        footerText={signupData.footerText}
        footerLink={signupData.footerLink}
      >
      <Form inputs={signupData.inputs} handleData={handleData} submitText={signupData.submitText}/>
      </AuthContainer>
    </div>
  )
}

export default Register
