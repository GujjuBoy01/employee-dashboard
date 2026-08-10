import { useEffect, useMemo, useRef, useState } from "react";
// import ChartsSection from "../../components/charts/ChartsSection";
import type { Employee } from "../../types/employee";
import { getEmployees } from "../../services/employeeService";
import AnalyticsCards from "../../components/Analytics/AnalyticsCards";
import AnalyticsCharts from "../../components/Analytics/AnalyticsCharts";
import DepartmentInsightCard from "../../components/Analytics/DepartmentInsightCard";
import { useNavigate } from "react-router";
// import DepartmentInsightCard from "../../components/Analytics/DepartmentInsightCard";

export default function AnalyticsPage(){

    const [employees,setEmployees] = useState<Employee[]>([]);

    useEffect(() => {
        const data = getEmployees();
        setEmployees(data);
    },[]);

    const [chartType,setChartType] = useState("column");
    const [search,setSearch] = useState("");
    const [categoryFilter,setCategoryFilter] = useState<string[]>([]);
    const [ageRange,setAgeRange] = useState<[number,number]>([0,100]);

    const [selectedDepartment,setSelectedDepartment] = useState<string | null>(null);
    const insightsRef = useRef<HTMLDivElement>(null); 

    const handleDepartmentClick = (department: string) => {
        setSelectedDepartment(prev => 
            prev === department ? null : department
        );

        setTimeout(() => {
            insightsRef.current?.scrollIntoView({
                behavior:"smooth",
                block:"start",
            });
        }, 100);
    };

    const navigate = useNavigate();

    const handleViewEmployees = (department:string | null) => {
        if(!department) return;

        navigate("/employees", {
            state: {
                department,
            },
        });
    };

    const calculateAge = (dob:Date) => {
        if (dob > new Date()) {
            return 0; // or throw error
        }
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        
        const monthDiff = today.getMonth() - dob.getMonth();
        
        if(
            monthDiff < 0 ||
            (monthDiff === 0 && today.getDate() < dob.getDate())
        ){
            age--;
        }
        
        return age; 
    };
    
    const getAgeCategory = (age:number) => {
        if(age < 25) return "Young";
        if(age < 40) return "Adult";
        return "Senior";
    };

    const processedEmployees = employees.map((employee) => {
        const age = employee.dob ? calculateAge(new Date(employee.dob)) : null;
        
        return{
            ...employee,
            age,
            category: age !== null ? getAgeCategory(age) : ""
        };
    });

    const filteredEmployees = processedEmployees.filter((employee) => {
        const searchText = search.toLowerCase();

        const matchesSearch = 
            employee.name.toLowerCase().includes(searchText) ||
            employee.email.toLowerCase().includes(searchText) ||
            employee.category.toLowerCase().includes(searchText) ||
            employee.department.toLowerCase().includes(searchText) ||
            employee.role.toLowerCase().includes(searchText) ||
            employee.country.toLowerCase().includes(searchText) ||
            employee.status.toLowerCase().includes(searchText) ||
            employee.gender.toLowerCase().includes(searchText);
        
        const age = employee.dob ? calculateAge(employee.dob) : null ;
        const category = age !== null ? getAgeCategory(age) : "";

        const matchesCategory =
            categoryFilter.length > 0
                ? categoryFilter.includes(category)
                : true;
        
        const matchesAgeRange = 
            age !== null &&
            age >= ageRange[0] &&
            age <= ageRange[1];


        return matchesSearch && matchesCategory && matchesAgeRange ;
    }); 

    const chartUsers = processedEmployees.filter((employee) => {
        const searchtext = search.toLowerCase();

        const matchesSearch =
            employee.name.toLowerCase().includes(searchtext) ||
            employee.email.toLowerCase().includes(searchtext);

        const matchesAge = 
            employee.age !== null &&
            employee.age >= ageRange[0] &&
            employee.age <= ageRange[1];
        
        return matchesSearch && matchesAge;
    });

    const categoryData = useMemo(() => {
        const data = [
            {category : "Young", count : 0, baseColor: "#4CAF50"},
            {category : "Adult", count : 0, baseColor: "#2196F3"},
            {category : "Senior", count : 0, baseColor: "#F44336"}
        ];
        
        chartUsers.forEach((user) => {
            if (user.category === "Young") data[0].count++;
            if (user.category === "Adult") data[1].count++;
            if (user.category === "Senior") data[2].count++;
        });

        //Highlight Logic
        return data.map((item) => ({
            ...item,
            color: categoryFilter.length === 0
                ? item.baseColor       // nothing selected → normal
                : categoryFilter.includes(item.category)   
                ? item.baseColor      // selected → strong
                : "#d3d3d3"        // not selected → faded
        }));
    },[chartUsers,categoryFilter]);
    
    const averageAge = useMemo(() =>{
        const validEmployees = filteredEmployees.filter(u => u.age !== null);

        if(validEmployees.length === 0) return 0;

        const total = validEmployees.reduce((sum,user) => sum + (user.age || 0),0);

        return Math.round(total / validEmployees.length);
    },[filteredEmployees]);

//-----------------Department Insight Card-------------------
    const departmentEmployees = 
        selectedDepartment
            ? employees.filter(
                emp => emp.department === selectedDepartment
            )
            : [];

    const employeeCount = 
        departmentEmployees.length;
    
    const topPerformer =
        departmentEmployees.length > 0
            ? departmentEmployees.reduce(
                (best,emp) => 
                    Number(emp.performance) >
                    Number(emp.performance) 
                        ? emp
                        : best
            )
            :null;

    const highestSalary = 
            departmentEmployees.length > 0
                ? departmentEmployees.reduce(
                    (best,emp) => 
                        Number(emp.salary) >
                        Number(best.salary)
                            ? emp
                            : best
                )
                : null;

    const newestHire = 
            departmentEmployees.length > 0
                ? departmentEmployees.reduce(
                    (best,emp) =>
                        Number(emp.joinDate) >
                        Number(best.salary)
                            ? emp
                            : best
                )
                : null;

    const activeEmployee = 
            departmentEmployees.filter(
                emp => emp.status === "Active"
            ).length;

    const inactiveEmployees = 
            departmentEmployees.filter(
                emp => emp.status === "InActive"
            ).length;

    const onleaveEmployees =
            departmentEmployees.filter(
                emp => emp.status === "On Leave"
            ).length;

    const avgSalary = 
            Math.round(
                departmentEmployees.reduce(
                    (sum,emp) => sum + emp.salary,
                    0
                ) / employeeCount
            );
            
    const avgPerformance =
            Math.round(
                departmentEmployees.reduce(
                    (sum,emp) => sum + emp.performance,
                    0
                ) / employeeCount
            );
            

//-----------------Employee Form Options----------------

    const departmentOption = [
        "Engineering/IT",
        "HR",
        "Design",
        "Social Media",
        "Marketing & Sales",
    ];
    

//-------------------------------------For charts------------------------------------------
    
    const genderData = useMemo(() => {
        const data = [
            {
                gender: "Male",
                count:0,
                color: "#3b82f6",
            },
            {
                gender: "Female",
                count:0,
                color: "#ec4899",
            },
        ];

        employees.forEach((emp) => {
            if(emp.gender === "Male") data[0].count++;
            if(emp.gender === "Female") data[1].count++;
        });

        return data;
    },[employees]);


    const departmentData = useMemo(() => {
        const colors = [
            "#3b82f6",
            "#10b981",
            "#f59e0b",
            "#ef4444",
            "#7a2bf0",
        ];

        return departmentOption.map((dept,index) => ({
            category: dept,
            count: employees.filter(
                emp => emp.department === dept
            ).length,
            color:
                selectedDepartment && 
                selectedDepartment !== dept 
                    ? "#d1d5db"
                    : colors[index]
        }));
    },[employees,selectedDepartment]);

    const selectedDepartmentColor = 
        departmentData.find(
            dept => dept.category === selectedDepartment
        )?.color;


    const statusData = useMemo(() => [
        {
            category: "Active",
            count: employees.filter(
                emp => emp.status === "Active" 
            ).length,
            color: "#22c55e"
        },
        {
            category: "InActive",
            count: employees.filter(
                emp => emp.status === "InActive" 
            ).length,
            color: "#f59e0b"
        },
        {
            category: "On Leave",
            count: employees.filter(
                emp => emp.status === "On Leave" 
            ).length,
            color: "#ef4444"
        },
        
    ],[employees]);


    const SalaryData = useMemo(() => {
        return [
            {
                category: "Low",
                count: employees.filter(e => (e.salary ?? 0) < 40000).length,
                color: "#ef4444"
            },
            {
                category: "Medium",
                count: employees.filter(
                    e => (e.salary ?? 0) >= 40000 &&
                         (e.salary ?? 0) < 70000
                ).length,
                color: "#f59e0b"
            },
            {
                category: "High",
                count: employees.filter(e => (e.salary ?? 0) > 70000).length,
                color: "#10b981"
            }
        ];
    },[employees])


    const performanceData = useMemo(() => {
        return [
            {
                category: "Poor",
                count: employees.filter(e => (e.performance ?? 0) <= 50).length,
                color: "#ef4444"
            },
            {
                category: "Average",
                count: employees.filter(
                    e => (e.performance ?? 0) > 50 &&
                         (e.performance ?? 0) <= 70
                ).length,
                color: "#f59e0b"
            },
            {
                category: "Good",
                count: employees.filter(
                    e => (e.performance ?? 0) > 70 &&
                         (e.performance ?? 0) <= 85
                ).length,
                color: "#3b82f6"
            },
            {
                category: "Excellent",
                count: employees.filter(e => (e.performance ?? 0) > 85).length,
                color: "#16a34a"
            }
            
        ]
    },[employees]);


//-------------CSS Style---------------
    const clearBtn = {
        background: "#ff4d4f",
        color: "#fff",
        border: "none",
        padding: "4px 8px",
        borderRadius: "8px",
        cursor: "pointer"
    };


    return(
        <div style={{fontFamily:"sans-serif"}}>
            <div className="mb-6">
                <h1 className="text-3xl font-bold">
                    Workforce Analytics
                </h1>

                <p className="text-slate-500 mt-1">
                    Visual insights into employee demographics, performance and department distribution.
                </p>
            </div>

            <AnalyticsCards 
                employees={employees}
                avergaeAge={averageAge}
            />
            <div className="top-section">
                {/* <div className="stats-container">
                    <StatCard title="Total Employees" value={filteredEmployees.length} />
                    <StatCard title="Average Age" value={averageAge} />
                </div> */}

                <AnalyticsCharts 
                    chartType={chartType}
                    setChartType={setChartType}
                    setSearch={setSearch}
                    setCategoryFilter={setCategoryFilter}
                    setAgeRange={setAgeRange}
                    ageRange={ageRange}
                    categoryData={categoryData}
                    clearBtn={clearBtn}
                    genderData={genderData}
                    departmentData={departmentData}
                    statusData={statusData}
                    SalaryData={SalaryData}
                    performanceData={performanceData}
                    handleDepartmentClick={handleDepartmentClick}
                    selectedDepartment={selectedDepartment}
                />

                {/* <DepartmentInsightCard
                    selectedDepartment={selectedDepartment}
                /> */}
                
            </div>  
            
            <div ref={insightsRef}>
                <DepartmentInsightCard 
                    selectedDepartment={selectedDepartment}
                    employeeCount={employeeCount}
                    activeEmployee={activeEmployee}
                    inactiveEmployees={inactiveEmployees}
                    onleaveEmployees={onleaveEmployees}
                    topPerformer={topPerformer}
                    highestSalary={highestSalary}
                    newestHire={newestHire}
                    avgSalary={avgSalary}
                    avgPerformance={avgPerformance}
                    onViewEmployees={handleViewEmployees}
                    departmentData={departmentData}
                    selectedDepartmentColor={selectedDepartmentColor}
                />
            </div>
        </div>
    )
}


// Selected Dapertment Insight Card

// {
//     selectedDepartment && (
//         <div className="bg-white rounded-xl border border-slate-200 p-5 mt-4" >
//             <h3 className="text-lg font-semibold mb-4">
//                 Department Insights
//             </h3>

//             <h3 className="text-lg font-semibold mb-2">
//                 {selectedDepartment}
//             </h3>

//             <div className="grid grid-cols-3 gap-4">
//                 <div className="col-span-3">
//                     👥 Employees:
//                     <strong>{employeeCount}</strong>
//                 </div>

//                 <div>
//                     ✅ Active:
//                     <strong>{activeEmployee}</strong>
//                 </div>

//                 {inactiveEmployees > 0 && (
//                     <div>
//                         ❌ Inactive:
//                         <strong>{inactiveEmployees}</strong>
//                     </div>
//                 )}
                
//                 {onleaveEmployees > 0 && (
//                     <div>
//                         🏖️ On Leave:
//                         <strong>{onleaveEmployees}</strong>
//                     </div>
//                 )}
                
//                 <div className="col-span-3 grid grid-cols-3">
//                     <div>
//                         🏆 Top Performer:
//                         <strong>
//                             {""}
//                             {topPerformer?.name}
//                         </strong>
//                     </div>

//                     <div>
//                         💰 Highest Salary:
//                         {""}
//                         <strong>
//                             {highestSalary?.name}
//                         </strong>
//                     </div>

//                     <div>
//                         🆕 Newest Hire:
//                         <strong>
//                             {""}
//                             {newestHire?.name}
//                         </strong>
//                     </div>
//                 </div>

//                 <div>
//                     💰 Avg Salary:
//                     <strong>
//                         ₹{(avgSalary).toLocaleString("en-IN")}
//                     </strong>
//                 </div>

//                 <div>
//                     📈 Avg Performance:
//                     <strong>
//                         {avgPerformance}%
//                     </strong>
//                 </div>
//             </div>
//         </div>
//     )
// }