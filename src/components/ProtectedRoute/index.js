import { Route } from "react-router-dom"
const ProtectedRoute = (props) => {

    const jwtToken = localStorage.getItem("jwt_token")
    console.log(jwtToken)

    return <Route {...props} />


}


export default ProtectedRoute