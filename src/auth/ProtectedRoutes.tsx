import { Navigate, Outlet } from "react-router";
import { useAuth } from "./AuthContext";

export default function ProtectedRoutes(){
    const {token,loading} = useAuth();
    // const token = localStorage.getItem("token");

    if(loading){
        return <h2>Loading...</h2>
    }

    return token ? <Outlet /> : <Navigate to="/login" />
}