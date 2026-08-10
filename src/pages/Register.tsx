import { useState } from "react";
import {useForm} from "react-hook-form";
import toast from "react-hot-toast";
import { BiSolidHide, BiSolidShow } from "react-icons/bi";
import { useNavigate } from "react-router";
import { addActivityLog } from "../services/activityLogService";

type RegisterFormData = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export default function Register(){

    const [showPassword,setShowPassword] = useState(false);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: {errors}
    } = useForm<RegisterFormData>();

    // useForm<RegisterFormData>({
    //     defaultValues:{
    //         name:"nigga",
    //         email: "black@911.com",
    //     }
    // })

    const onSubmit = (data: RegisterFormData) => {
        // console.log(data);
        const existingUsers = JSON.parse(localStorage.getItem("users") || "[]" );
        existingUsers.push(data);

        localStorage.setItem("users",JSON.stringify(existingUsers)); 

        toast.success("Registered Successfully");
        // alert("Registered Successfully");

        addActivityLog(
            "User Registered",
            data.name
        );

        navigate("/login");
    }

    const password = watch("password");

    return(
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 ">
            <section className="bg-white w-[400px] p-8 rounded-3xl shadow-2xl ">

                <h2 className="text-3xl font-bold text-center mb-6">
                    Create Account
                </h2>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-2"
                >
                    <div>
                        <label>Name:</label>

                        <input
                            type="text"
                            className="w-full border rounded-lg p-2 mt-1"
                            placeholder="Enter Your Name"
                            {...register("name",{
                                required:"Name is Required"
                            })}
                        />

                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label>Email:</label>

                        <input
                            type="email"
                            className="w-full border rounded-lg p-2 mt-1"
                            placeholder="Enter Your Email"
                            {...register("email",{
                                required:"Email is Required"
                            })}
                        />

                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label>Password:</label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="w-full border rounded-lg p-2 mt-1"
                                placeholder="Enter your password"
                                {...register("password",{
                                    required:"Enter Password",
                                    minLength: {
                                        value:8,
                                        message: "Minimum 8 Characters"
                                    }
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-2 text-xl text-indigo-600 bg-transparent cursor-pointer translate-y-3 mt-1"
                            >
                                {showPassword ?<BiSolidHide /> : <BiSolidShow /> }
                            </button>
                        </div>
                        
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label>Confirm Password:</label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="w-full border rounded-lg p-2 mt-1"
                                placeholder="Confirm your password"
                                {...register("confirmPassword",{
                                    required:"Confirm Your Password",
                                    validate: (value) => 
                                        value === password ||
                                        "Passwords do not match"
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-2 text-xl text-indigo-600 bg-transparent cursor-pointer translate-y-3 mt-1"
                            >
                                {showPassword ?<BiSolidHide /> : <BiSolidShow /> }
                            </button>
                        </div>
                        
                        {errors.confirmPassword && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    <button 
                        className="bg-indigo-600 hover:bg-indigo-500 transition-all text-white py-3 rounded-xl font-semibold mt-2"
                    >   
                        Register
                    </button>
                </form>
                <p className="mt-3 text-center">
                    Already have an Account?{" "}
                    <a href="/login" className="hover:underline hover:underline-offset-2 text-indigo-700">Sign In</a>
                </p>
            </section>
        </div>
    )
}