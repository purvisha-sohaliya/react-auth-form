import * as yup from 'yup';

const emailField = yup.string().email().required("Email is required");
const passwordField = yup.string().min(6, "Password must be at least 6 character").required("Password is required").trim();

export const loginSchema = yup.object({
    email: emailField,
    password: passwordField
});

export const registerSchema = yup.object({
    name: yup.string().required("Name is required"),
    email: emailField,
    password: passwordField,
    confirmPassword: yup.string().oneOf([yup.ref("password")], "Passwords must match")
        .required("Confirm password is required")
});