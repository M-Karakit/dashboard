import type { AuthConfig } from '../../interfaces';



export const loginData: AuthConfig = {
    logo: '/assets/imgs/Logo.webp',
    title: "SIGN IN",
    subtitle: "Enter your credentials to access your account",
    inputs: [
        {
            type: "email",
            name: "email",
            placeholder: "Enter your email",
            lable: "Email"
        },
        {
            type: "password", 
            name: "password",
            placeholder: "Enter your password",
            lable: "Password"
        }
    ],
        submitText: "SIGN IN",
        footerText: "Don't have an account? ",
        footerLink: {
            text: "Create one",
            href: "/register"
    }
};

export const signupData: AuthConfig = {
    logo: '/assets/imgs/Logo.webp',
    title: "Sign Up",
    subtitle: "Fill in the following fields to create an account.", 
    inputs: [
        {
            type: "text",
            name: "first_name",
            placeholder: "Enter your name",
            lable: "First Name",
            width: "half"
        },
        {
            type: "text",
            name: "last_name",
            placeholder: "Last name",
            lable: "Last Name",
            width: "half"
        },
        {
            type: "text",
            name: "user_name",
            placeholder: "Enter username",
            lable: "Username"
        },
        {
            type: "email",
            name: "email", 
            placeholder: "Enter your email",
            lable: "Email"
        },
        {
            type: "password",
            name: "password",
            placeholder: "Enter Password",
            lable: "Password",
            width: "half"
        },
        {
            type: "password",
            name: "password_confirmation",
            placeholder: "Re-enter your password",
            lable: "Password Confirmation",
            width: "half"
        },
        {
            type: "file",
            name: "profile_image",
            lable: "Profile Image"
        }
    ],
        submitText: "Sign Up",
        footerText: "Already have an account? ",
        footerLink: {
            text: "Sign in", 
            href: "/"
    }
};
