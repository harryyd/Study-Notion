import * as yup from "yup";

export const loginValidation = yup.object({
    email: yup
        .string()
        .email("Invalid email format")
        .required("Email is required"),

    password: yup
        .string()
        .required("Password is required")
 // this is how you refer the another fiels in yup
});
