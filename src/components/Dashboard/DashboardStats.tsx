import { FaMoneyBillWave, FaTrophy, FaUsers } from "react-icons/fa";
import type { Employee } from "../../types/employee"
import StatsCard from "./StatsCard";

type DashboardStatsProps = {
    employees: Employee[];
    avergaeAge:number;
}

export default function DashboardStats(
    {
        employees,
        // avergaeAge
    }:DashboardStatsProps){

    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
        (e)=> e.status === "Active"
    ).length;

    const onLeaveEmployees = employees.filter(
        (e) => e.status === "On Leave"
    ).length;

    const InactiveEmployyes = employees.filter(
        (e) => e.status === "InActive"
    ).length;


    const averageSalary = 
        employees.length > 0
            ? Math.round(
                employees.reduce(
                    (sum, e) => 
                        sum + Number(e.salary || 0),
                    0
                ) / employees.length
            )
            : 0;

    
    const averagePerformance =
        employees.length > 0
            ? Math.round(
                employees.reduce(
                    (sum, e) => 
                        sum + Number(e.performance || 0),
                    0
                ) / employees.length
            )
            : 0;


    // const averageTenure = 
    //     employees.length > 0
    //         ? (
    //             employees.reduce((sum, e) => {
    //                 const joined = new Date(e.joinDate);

    //                 const years = (Date.now() - joined.getTime()) / (1000 * 60 * 60 * 24 * 365);

    //                 return sum + years;
    //             }, 0) / employees.length
    //         ).toFixed(1)
    //         : "0";


    // const maleEmployees = employees.filter(
    //     emp => emp.gender === "Male"
    // ).length;

    // const femaleEmployees = employees.filter(
    //     emp => emp.gender === "Female"
    // ).length;


    const topPerformer = 
        employees.length > 0
            ? employees.reduce((best,emp) => 
                emp.performance > best.performance
                    ? emp
                    : best
            )
            : null;
    
    const highestSalaryEmployee = 
            employees.length > 0
                ? employees.reduce((best,emp) => 
                    emp.salary > best.salary
                        ? emp
                        : best
                )
                : null;

    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">

            <StatsCard
                title="Total Employees"
                value={totalEmployees}
                icon={<FaUsers />}
            />

            <StatsCard
                title="Active"
                value={activeEmployees}
            />

            <StatsCard
                title="On Leave"
                value={onLeaveEmployees}
            />

            <StatsCard
                title="InActive"
                value={InactiveEmployyes}
            />

            <StatsCard
                title="Average Salary"
                value={`₹${averageSalary.toLocaleString("en-IN")}`}
            />

            <StatsCard
                title="Average Performance"
                value={`${averagePerformance}%`}
            />

            {/* <StatsCard
                title="Average Age"
                value={`${avergaeAge} Years`}
            />

            <StatsCard
                title="Average Tenure"
                value={`${averageTenure} Years`}
            />

            <StatsCard
                title="Male Employees"
                value={maleEmployees}
                icon={<FaMale />}
            />  

            <StatsCard
                title="Female Employees"
                value={femaleEmployees}
                icon={<FaFemale />}
            /> */}

            <StatsCard
                title="Top Performer"
                value={`${topPerformer?.performance}%`}
                subtitle={topPerformer?.name}
                icon={<FaTrophy />}
            />

            <StatsCard
                title="Highest Salary"
                value={`₹${highestSalaryEmployee?.salary?.toLocaleString("en-IN")}`}
                subtitle={highestSalaryEmployee?.name}
                icon={<FaMoneyBillWave />}
            />

        </div>
    )
}