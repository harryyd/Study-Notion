

import { PropTypes } from "prop-types"  
// import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const VerifyEmailProtection = ({children}) =>{

    // const {verifyEmailToken} = useSelector((state) => state.auth) ;


    const verifyEmailToken =  localStorage.getItem("verifyEmailToken") ? JSON.parse(localStorage.getItem("verifyEmailToken")) : null ; 
    console.log(verifyEmailToken , "eadksnfl") ; 

    // const { signupToken } = useSelector((state) => state.auth) ;

    // console.log("signup data in verify email protection " , signupToken) ;

    // const token = sessionStorage.getItem("signupToken") ? JSON.parse(sessionStorage.getItem("signupToken")) : null || signupToken ;

    if(verifyEmailToken){
        return children ;
    } else {
        return <Navigate to="/signup" />
    }
}

VerifyEmailProtection.propTypes = {
  children: PropTypes.node.isRequired,
};

export default VerifyEmailProtection ;