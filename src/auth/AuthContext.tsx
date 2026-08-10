import React, { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
    token: string | null;
    login: (token: string) => void;
    logout: () => void;
    loading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
    children,
} : {
    children: React.ReactNode;
}){

    const [token,setToken] = useState<string | null>(null);
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem("token");

        if(storedToken){
            setToken(storedToken);
        }

        setLoading(false);
    }, []);

    const login = (newToken: string) => {
        localStorage.setItem("token",newToken);

        setToken(newToken);
    };

    const logout = () => {
        localStorage.removeItem("token");

        setToken(null);
    };

    return(
        <AuthContext.Provider
            value={{
                token,
                login,
                logout,
                loading,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
};
 
export const useAuth = () => {

    const context = useContext(AuthContext);

    if(!context){
        throw new Error("UseAuth must be used inside AuthProvider");
    }

    return context;
};