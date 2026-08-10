import { Button } from "@progress/kendo-react-buttons";
import { NavLink, Outlet, useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import { Dialog } from "@progress/kendo-react-dialogs";
import { useAuth } from "../../auth/AuthContext";
import { FaArrowLeft, FaArrowRight, FaHistory, FaRegChartBar, FaUsers } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { AiFillHome } from "react-icons/ai";
import ScrollToTop from "../ui/ScrollToTop";
export default function Layout(){

    const [showDialog,setShowDialog] = useState(false);
    const [collapsed,setCollapsed] = useState(false);

    const menuItems = [
        {
            name: "HomePage",
            path: "/",
            icon: <AiFillHome size={20} />,
        },
        {
            name: "Employees",
            path: "/employees",
            icon: <FaUsers size={20} />,
        },
        {
            name: "Analytics",
            path: "/analytics",
            icon: <FaRegChartBar size={20} />,
        },     
        {
            name: "ActivityLogs",
            path: "/activity-logs",
            icon: <FaHistory size={20} />,
        },    
    ];

    const navigate = useNavigate();
    const {logout} = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
        toast("LogOut Successful...See you soon🙂🫶",{
            icon: "👋",
            style: {
                background: "#333",
                color : "white"
            }
        })
    }
    
    const styles = {
        container: {
            display: "flex",
            minHeight: "100vh",
            background: "#f3f4f6",
        },
    };

    return(
        <>
            <div style={styles.container}>
                <ScrollToTop />

                <aside className= {`
                        ${
                        collapsed
                            ? "w-20 min-w-20"
                            : "w-64 min-w-64"
                        }
                        bg-slate-900 text-white h-screen sticky top-0 shadow-xl flex flex-col 
                        justify-between transition-all duration-300`}
                >
                    <div className="p-6 border-b border-slate-700">
                        <div className="flex items-center justify-center gap-6">
                            {!collapsed && (
                                <h2 
                                    onClick={() => navigate("/")}
                                    className="text-3xl font-bold tracking-wide text-indigo-500 cursor-pointer">
                                    DashBoard
                                </h2>
                            )}

                            <button
                                onClick={() => setCollapsed(!collapsed)}
                                className="text-white bg-slate-800 px-2 py-1 rounded-md hover:bg-slate-700"
                            >
                                {collapsed ? <FaArrowRight /> : <FaArrowLeft />}
                            </button>
                        </div>
                        
                    </div>

                    <nav>
                        <ul className="flex flex-col gap-2 p-4">
                            {menuItems.map((item) => (
                                <li key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `
                                            flex items-center ${collapsed ? "justify-center" : "gap-3" } px-4 py-3 rounded-xl
                                            transition-all duration-200 font-medium
                                            ${
                                                isActive
                                                    ? "bg-indigo-600 text-white shadow-lg"
                                                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                            }
                                            `
                                        }
                                    >
                                        {item.icon}
                                        {!collapsed && item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <Button 
                        onClick={() => setShowDialog(true)}
                        style={{margin:"10px"}} themeColor="tertiary"
                    >
                        <div className="flex items-center justify-center gap-2">
                            <FiLogOut size={18}/> 
                            
                            {!collapsed && "Log Out"}
                        </div>
                        
                    </Button>
                </aside>    

                <main className="flex-1 bg-slate-100 p-6 overflow-y-auto">                    
                    <Outlet />
                </main>

                <Toaster position="top-center" />

                {
                    showDialog && (
                        <Dialog
                            title={"Confirm Logout"}
                            onClose={() => setShowDialog(false)}
                        >
                            <p
                                style={{
                                    margin: "25px",
                                    fontSize: "15px",
                                    textAlign: "center",
                                }}
                            >
                                Are you sure you want to logout?
                            </p>

                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    gap: "10px",
                                    marginTop:"30px"
                                }}
                            >
                                <Button
                                    onClick={() => setShowDialog(false)}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    themeColor="error"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </Button>
                            </div>
                        </Dialog>
                    )
                }
            </div>

        </> 
    );
}



    // const menuItems = [
    //     {
    //         name: "HomePage",
    //         path:"/",
    //         icon: <AiFillHome size={20} />,
    //     },
    //     {
    //         name: "Employees",
    //         path:"/employees",
    //         icon: <FaUsers size={20} />,
    //     },
    //     {
    //         name: "Analytics",
    //         path:"/analytics",
    //         icon: <FaRegChartBar size={20} />,
    //     },

    //     // {
    //     //     name: "DashBoard API",
    //     //     path:"/dashboard-api",
    //     //     // icon: <Users size={18} />,
    //     // },
    //     // {
    //     //     name: "Backup UI",
    //     //     path:"/backup-ui",
    //     //     // icon: <Users size={18} />,
    //     // },
    //     // {
    //     //     name: "FullStack Dashboard",
    //     //     path:"/fullstack-dashboard",
    //     //     // icon: <Users size={18} />,
    //     // },
    //     // {
    //     //     name: "Kendo Other Components",
    //     //     path:"/all-other-components",
    //     //     // icon: <Users size={18} />,
    //     // }              
    // ];


//    const styles = {
//         container: {
//             display: "flex",
//             minHeight: "100vh",
//             background: "#f3f4f6",
//         },

//         // sidebar: {
//         //     width: "260px",
//         //     background: "#111827",
//         //     color: "white",
//         //     position: "sticky",
//         //     top: 0,
//         //     height: "100vh",
//         //     padding: "20px",
//         //     boxSizing: "border-box",
//         //     boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
//         // },

//         // logoSection: {
//         //     marginBottom: "30px",
//         // },

//         // logo: {
//         //     margin: 0,
//         //     fontSize: "28px",
//         //     fontWeight: "700",
//         //     color: "white",
//         // },

//         // menu: {
//         //     listStyle: "none",
//         //     padding: 0,
//         //     margin: 0,
//         //     display: "flex",
//         //     flexDirection: "column",
//         //     gap: "10px",
//         // },

//         // link: {
//         //     display: "flex",
//         //     alignItems: "center",
//         //     gap: "12px",
//         //     padding: "14px 16px",
//         //     borderRadius: "12px",
//         //     textDecoration: "none",
//         //     fontSize: "15px",
//         //     fontWeight: "500",
//         //     transition: "0.3s",
//         // },

//         // mainContent: {
//         //     flex: 1,
//         //     padding: "24px",
//         //     overflowY: "auto",
//         // },
//     };