import type { Employee } from "../../types/employee";
import { Dialog } from "@progress/kendo-react-dialogs";
import StatusBadge from "../ui/StatusBadge";
import PerformanceCells from "../grid-cellls/PerformanceCells";


interface EmployeeViewProps {
    employee: Employee | null;
    show: boolean;
    onClose: () => void;
    age: any;
    getAgeCategory: any;
}
export default function EmployeesViewDetails({
    employee,
    show,
    onClose,
    age,
    getAgeCategory,
}:EmployeeViewProps){

    if(!show || !employee) return null;

    const getTenure = (joinDate: Date) => {
        const today = new Date();

        let years = today.getFullYear() - joinDate.getFullYear();

        let months = today.getMonth() - joinDate.getMonth();

        if(months < 0){
            years--;
            months += 12;
        }

        return `${years}y ${months}m`
    }

    const tenure = 
        employee.joinDate
            ? getTenure(new Date(employee.joinDate))
            : "-";


    const ageCategory = getAgeCategory(
        age(employee.dob)
    );

    const salaryLevel =
        employee.salary >= 100000
            ? "High Salary Range"
            : employee.salary >= 50000
                ? "Medium Salary Range"
                : "Low Salary Range";

    const performaceLevel = 
        employee.performance >= 85
            ? "Excellent"
            : employee.performance >= 70
                ? "good"
                : employee.performance >= 50
                    ? "Average"
                    : "Needs Improvement";

    return(
        <Dialog
            title={"Employee Details"}
            onClose={onClose}
            width={650}
        >
            <div className="flex flex-col items-center mb-6">
                <img 
                    src={employee.avatar}
                    alt={employee.name}
                    className="w-24 h-24 rounded-full object-cover border"
                />

                <h2 className="text-2xl font-bold mt-3">
                    {employee.name}
                </h2>

                <p className="text-slate-500">
                    {employee.role}
                </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-3 gap-3 mt-3">
                <div>
                    <p className="text-slate-500 text-sm">
                        Department
                    </p>

                    <p className="font-semibold">
                        {employee.department}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Email
                    </p>

                    <p className="font-semibold">
                        {employee.email}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Gender
                    </p>

                    <p className="font-semibold">
                        {employee.gender}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Age
                    </p>

                    <p className="font-semibold">
                        {employee.dob && age(employee.dob)}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Country
                    </p>

                    <p className="font-semibold">
                        {employee.country}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Status
                    </p>

                    <p className="font-semibold">
                        <StatusBadge
                            status={employee.status}
                        />
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Salary
                    </p>

                    <p className="font-semibold">
                        ₹{(employee.salary).toLocaleString("en-IN")}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Join Date
                    </p>

                    <p className="font-semibold">
                        {employee.joinDate}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500 text-sm">
                        Performace
                    </p>

                    <p className="font-semibold w-50">
                        <PerformanceCells 
                            performance={employee.performance}
                        />
                    </p>
                </div>

            </div>

            <div className="border-t mt-6 pt-4">
                <h3 className="text-lg font-semibold mb-4">
                    Employee Insights
                </h3>

                <div className="grid grid-cols-2 gap-4">

                    <div>
                        <p className="text-slate-500 text-sm">
                            Tenure
                        </p>
                        
                        <p className="font-semibold">
                            {tenure}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-500 text-sm">
                            Age Category
                        </p>
                        
                        <p className="font-semibold">
                            {ageCategory}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-500 text-sm">
                            Salary Level
                        </p>
                        
                        <p className="font-semibold">
                            {salaryLevel}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-500 text-sm">
                            Performance Level
                        </p>
                        
                        <p className="font-semibold">
                            {performaceLevel}
                        </p>
                    </div>
                </div>
            </div>
            
        </Dialog>
    )
}