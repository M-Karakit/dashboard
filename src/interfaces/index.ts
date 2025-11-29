import type { ReactNode } from "react";

export interface Input {
    type: string,
    name: string,
    placeholder?: string,
    lable: string,
    width?: "half" | "full",
}

export interface FormProps {
    inputs: Array<Input>,
    handleData: (data: SignUpInterface) => void,
    submitText: string,
}

export interface LoginInterface {
    email: string,
    password: string,
}

export interface SignUpInterface {
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    confirmPassword: string,
    profileImage: File,
}

export interface AuthContainerProps {
  logo: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footerText: string;
  footerLink: {
    text: string;
    href: string;
  };
}

export interface AuthConfig {
    logo: string;
    title: string;
    subtitle: string;
    inputs: Input[];
    submitText: string;
    footerText: string;
    footerLink: {
        text: string;
        href: string;
    };
}

export interface SideBarProps {
    logo: string;
    avatar?: string;
    userName?: string;
    menu: Array<{
        name: string;
        icon: string;
        path: string;
    }>;
}