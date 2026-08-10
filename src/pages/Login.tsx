import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { BiSolidHide, BiSolidShow } from "react-icons/bi";
import toast, { Toaster } from "react-hot-toast";
import { addActivityLog } from "../services/activityLogService";

export default function Login(){
    const [name,setName] = useState("");
    const [pswd,setPswd] = useState("");
    const [showPassword,setShowPassword] = useState(false);

    const navigate = useNavigate(); 
    const {login} = useAuth();

    const handleSubmit= async (e:any) => {
        e.preventDefault();
        // console.log(name,pswd);

        const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");

        if(!storedUsers || storedUsers.length === 0){
            toast("Create an Account & Register first!!",{
                icon: "😤",
                style: {
                    borderRadius: "10px",
                    background: "#333",
                    color: "#fff",
                }
            });
            // alert("Create an Account & Register first!!");
            console.log("No registered user");
            return;
        }

        const matchedUser = storedUsers.find(
            (user:any) => 
                (user.name === name || user.email === name) &&
                user.password === pswd
        );

        if(matchedUser){
            
            login("fake-jwt-token");

            addActivityLog(
                "User Logged In",
                matchedUser.name
            );

            toast.success("Login Successfully");
            // alert("Login Succesfully");
            console.log("Login Success");

            navigate("/");
        } else{
            toast.error("Invalid Username or Password");
            // alert("Invalid Username or Password");
            console.log("Invalid Info");
        }  
    };

    // if(name === "mehul" && pswd === "mp@123"){
    //     login("fake-jwt-token");

    //     alert("Login Succesfully");
    //     console.log("Login Success");

    //     navigate("/");
    // }
    // else{
    //     alert("Invalid Username or Password");
    //     console.log("Invalid Info");
    // }

    return(
        <div
            style={{
                minHeight:"100vh",
                display:"flex",
                justifyContent:"center",
                alignItems:"center",
                background:
                    "linear-gradient(135deg, #4f46e5, #7c3aed)",
            }}
        >   
            <section
                style={{
                    backgroundColor:"white",
                    width:"300px",
                    color:"black",
                    padding:"20px",
                    borderRadius:"10px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                }}
            >
                <h1 style={{
                    marginBottom:"20px",
                    textAlign:"center",  
                    fontSize:"20px",
                    // fontWeight:"bold",
                }}>
                    Sign In
                </h1>
                <form 
                    onSubmit={handleSubmit}
                    style={{
                        display:"flex", 
                        flexDirection:"column" ,
                        width:"250px",
                        gap:"7px"                        
                    }}
                >
                    <label htmlFor="username" >UserName:</label>
                    <input 
                        type="text" 
                        id="username" 
                        autoComplete="off"
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                        required
                        placeholder="Enter your name or email"
                        style={{
                            padding: "7px",
                            borderRadius: "8px",
                            border: "1px solid gray",
                        }}  
                    />

                    <label htmlFor="password" >Password:</label>
                    <div style={{position:"relative"}}>
                        <input 
                            type={showPassword ? "text" : "password"} 
                            id="password" 
                            autoComplete="off" 
                            placeholder="Enter Password"
                            onChange={(e) => setPswd(e.target.value)}
                            value={pswd}
                            required
                            style={{
                                padding: "7px 35px 7px 7px",
                                borderRadius: "8px",
                                border: "1px solid gray",
                                width:"100%"
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-2 text-lg text-indigo-600 bg-transparent cursor-pointer translate-y-2 mt-1"
                        >
                            {showPassword ?<BiSolidHide /> : <BiSolidShow /> }
                        </button>
                    </div>           

                    <button 
                        style={{
                            background: "#4f46e5",
                            color: "white",
                            padding: "10px",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                            marginTop: "10px",
                        }}>
                        Login
                    </button>
                </form>
                <p style={{marginTop:"10px"}}>
                    Need an Account?
                    <br />
                    <span className="no-underline hover:underline hover:underline-offset-2 hover:decoration-indigo-600">
                        <a href="/register" style={{color:"#4f46e5"}}>Sign Up</a>
                    </span>
                </p>
            </section>
            <Toaster />
        </div>
    )
}