import { FaEdit, FaPlus, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";

export const getActivityIcon = (action:string) => {

    if (action.includes("Added")) {
        return <FaPlus className="text-green-600" />;
    }

    if (action.includes("Updated")) {
        return <FaEdit className="text-blue-600" />;
    }

    if (action.includes("Deleted")) {
        return <FaTrash className="text-red-600" />;
    }

    if (action.includes("Logged In")) {
        return <FaSignInAlt className="text-purple-600" />;
    }

    if (action.includes("Registered")) {
        return <FaUserPlus className="text-orange-600" />;
    }

    return null;
}