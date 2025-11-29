import { useEffect, useState } from "react"
import Form from "../../../components/Form/Form"
import type { LoginInterface } from "../../../interfaces"
import AuthContainer from "../../../components/AuthContainer/AuthContainer"
import { loginData } from "../../../Data/AuthData/AuthData"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const Login = () => {
    const [data, setData] = useState({
        email: "",
        password: "",
    })

    const navigate = useNavigate()

    useEffect(() => {
        if (data.email != ""){
            axios.post("https://dashboard-i552.onrender.com/api/login", data, {
                headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
                }
            })
            .then(res => {
                console.log(res.data)
                localStorage.setItem("token", res.data.token)
                localStorage.setItem("userProfile", JSON.stringify({
                name: res.data.user.user_name,
                avatar: res.data.user?.profile_image_url || "/assets/imgs/avatar.webp"
            }))
                navigate("/dashboard")
            })
            .catch(err => console.log(err))
        }
    }, [data, navigate])

    const handleData = (data: LoginInterface) => {
        setData(data)
    }
    
    return (
        <div>
            <AuthContainer
                logo={loginData.logo}
                title={loginData.title}
                subtitle={loginData.subtitle}
                footerText={loginData.footerText}
                footerLink={loginData.footerLink}
            >
            <Form inputs={loginData.inputs} handleData={handleData} submitText={loginData.submitText}/>    
            </AuthContainer>
        </div>
    )
}

export default Login
