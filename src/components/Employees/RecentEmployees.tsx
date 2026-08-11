// import { Button } from "@progress/kendo-react-buttons";
import type { Employee } from "../../types/employee";
import { FaAnglesRight } from "react-icons/fa6";
import { useNavigate } from "react-router";

interface Props {
    employees: Employee[];
}


export default function RecentEmployees({employees}:Props){

    const navigate = useNavigate();

    const recentEmployees = [...employees].sort(
        (a,b) => 
            new Date(b.joinDate).getTime() - 
            new Date(a.joinDate).getTime()
    ).slice(0,5);

    const getJoinDuration = (joinDate: Date) => {
        const today = new Date();

        let years = today.getFullYear() - joinDate.getFullYear();

        let months = today.getMonth() - joinDate.getMonth();

        if(months < 0){
            years--;
            months += 12;
        }

        if(years === 0){
            return `Joined ${months} months ago`
        }

        return `Joined ${years}y ${months}m ago`
    }


    return(
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">
                    Recent Employees
                </h2>

                <button
                    className="flex items-center bg-violet-600 rounded-xl hover:bg-violet-800 gap-2 border px-2 py-0.5 text-white" 
                    onClick={() => navigate("/employees")}
                >
                    Employee Details <FaAnglesRight />
                </button>
            </div>

            <div className="space-y-4">
                {recentEmployees.map((employee) => (
                    <div
                        key={employee.id}
                        className="flex items-center justify-between border-b border-slate-100 mb-3"
                    >   
                        <div className="flex items-center gap-3">
                            <img
                                src={employee.avatar}
                                alt={employee.name}
                                className="w-12 h-12 rounded-full object-cover"
                            />

                            <div>
                                <p className="font-medium">
                                    {employee.name}
                                </p>

                                <p className="text-sm text-slate-500">
                                    {employee.department}
                                </p>
                            </div>
                        </div>

                        <div className="text-left min-w-[140px]">
                            <p className="text-sm text-slate-700">
                                {employee.joinDate}
                            </p>
                            
                            <p className="text-sm text-slate-500">
                                {getJoinDuration(
                                    new Date(employee.joinDate)
                                )}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}