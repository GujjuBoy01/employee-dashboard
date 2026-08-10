import { useEffect, useMemo, useState } from "react";
import "../../styles/UserUi.css"
import type { Employee } from "../../types/employee";
import { getEmployees } from "../../services/employeeService";
import DashboardStats from "../../components/Dashboard/DashboardStats";
import ChartsSection from "../../components/charts/ChartsSection";
import RecentEmployees from "../../components/Employees/RecentEmployees";
// import { Button } from "@progress/kendo-react-buttons";
import { FaAnglesRight } from "react-icons/fa6";
import { useNavigate } from "react-router";
import DashBoardBanner from "../DashBoardBanner";
import RecentActivityCard from "../../components/Dashboard/RecentActivityCard";


export default function UserUI() {

    const [employees,setEmployees] = useState<Employee[]>([]);

    useEffect(() => {
        const data = getEmployees();
        setEmployees(data);
    },[]);

    // console.log(employees)

    const [chartType,setChartType] = useState("column");
    const [search,setSearch] = useState("");
    const [categoryFilter,setCategoryFilter] = useState<string[]>([]);
    const [ageRange,setAgeRange] = useState<[number,number]>([0,100]);
    const navigate = useNavigate();
    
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


        return matchesSearch && matchesCategory && matchesAgeRange;
    }); 

    // const result = process(filteredEmployees, dataState);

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
    
//-------------------------------------For charts------------------------------------------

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

    // console.log("categoryFilter:", categoryFilter);

    const averageAge = useMemo(() =>{
        const validEmployees = filteredEmployees.filter(u => u.age !== null);

        if(validEmployees.length === 0) return 0;

        const total = validEmployees.reduce((sum,user) => sum + (user.age || 0),0);

        return Math.round(total / validEmployees.length);
    },[filteredEmployees]);

    // const topPerformer = 
    //     employees.length > 0
    //         ? employees.reduce((best,emp) => 
    //             emp.performance > best.performance
    //                 ? emp
    //                 : best
    //         )
    //         : null;
    
    // const highestSalaryEmployee = 
    //         employees.length > 0
    //             ? employees.reduce((best,emp) => 
    //                 emp.salary > best.salary
    //                     ? emp
    //                     : best
    //             )
    //             : null;

    const totalDepartments = 
            new Set(employees.map((e) => e.department)).size;

    const totalCountries = 
            new Set(employees.map((e) => e.country)).size;

    const currentYear = new Date().getFullYear();

    const newHiresThisYear = employees.filter(
        emp => new Date(emp.joinDate).getFullYear() === currentYear
    ).length;

    const longestServingEmployee = 
        employees.length > 0 
            ? employees.reduce((oldest,emp) => 
                new Date(emp.joinDate) <
                new Date(oldest.joinDate)
                    ? emp
                    : oldest
            )
            :null;
    

//-----------------Employee Form Options----------------

    // const genderOption = [
    //     "Male",
    //     "Female"
    // ]

    // const statusOptions = [
    //     "Active",
    //     "InActive",
    //     "On Leave"
    // ];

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
            color: colors[index]
        }));
    },[employees]);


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

//-----------------------CSS Styles------------------------

    // const addBtn = {
    //     // background: "#1a6ac5",
    //     color: "#fff",
    //     border: "none",
    //     padding: "10px 16px",
    //     borderRadius: "10px",
    //     cursor: "pointer",
    //     fontWeight: "500",
    //     transition: "0.2s",
    //     boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    // }

    const clearBtn = {
        background: "#ff4d4f",
        color: "#fff",
        border: "none",
        padding: "4px 8px",
        borderRadius: "8px",
        cursor: "pointer"
    };

    return (
        <div className="page-style">

            <DashBoardBanner/>

            {/* HEADER */}
            <div className="mb-8">
                <h2 className="title-style">Employee DashBoard</h2>

                <p className="text-slate-500 mt-2">
                    Monitor employee performance, workforce distribution and recent activity.
                </p>
            </div>

            <DashboardStats 
                employees={employees}
                avergaeAge={averageAge}
            />

            <div className="bg-indigo-200 rounded-xl p-4 border border-slate-200 flex flex-wrap justify-center gap-4 shadow-sm mb-10">
                    
                    <span>🏢 Departments: {totalDepartments} </span>
                    <span>|</span>
                    <span>🌎 Countries: {totalCountries} </span>  
                    <span>|</span>
                    <span>📅 New Hires This Year: {newHiresThisYear} </span>
                    <span>|</span>
                    <span>🏆 Longest Serving: {longestServingEmployee?.name ?? "-"} </span>
            </div>


            {/* STATS + CHART */}
            <div className="top-section">
                {/* <div className="stats-container">
                    <StatCard title="Total Employees" value={filteredEmployees.length} />
                    <StatCard title="Average Age" value={averageAge} />
                </div> */}
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-semibold mb-4">
                        Quick Analytics
                    </h3>

                    <button
                        className="flex items-center gap-1 text-blue-600 font-medium hover:text-blue-800"
                        onClick={() => navigate("/analytics")}
                    >
                        See More<FaAnglesRight />
                    </button>
                </div>
                

                <ChartsSection 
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
                />
               
            </div>  

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <RecentEmployees
                    employees={employees}
                />

                <RecentActivityCard />
            </div>
            
        </div>
        
    );
}



// Inplace of EmployeeGrid :

{/* <Grid data={result.data} total={result.total} {...dataState} sortable pageable pageSize={5}
        onDataStateChange={(e) => setDataState(e.dataState)}
        onItemChange={handleItemChange}
        style={{height:"550px",width:"100%"}}
        scrollable="scrollable"
    >
        <GridColumn field="id" title="ID" width="50px" />
        <GridColumn field="name" title="Name" width="150px" cells={{data:(EditableCell)}} />
        <GridColumn 
            field="dob" 
            title="DOB"
            width="120px"
            cells={{data:(props) => (
                <td>
                    {props.dataItem.dob
                        ? new Date(props.dataItem.dob).toLocaleDateString()
                        : ""
                    }
                </td>
            )}} 
        />
        <GridColumn 
            field="age"
            title="Age"
            width="70px" 
            cells={{data:(props) => (
                <td>
                    {props.dataItem.dob
                        ? calculateAge(new Date(props.dataItem.dob))
                        : ""
                    }
                </td>
            )}}
        />
        <GridColumn
            field="category"
            title="Category"
            width="100px"
            cells={{data:(props) => {
                const dob = props.dataItem.dob;
                if(!dob) return <td></td>;

                const age = calculateAge(new Date(dob))

                const getAgeCategory = (age: number) => {
                    if(age < 25) return "Young";
                    if(age < 40) return "Adult";
                    return "Senior";
                }

                return(
                    <td
                        style={{
                        color:
                            age < 25
                            ? "green"
                            : age < 40
                            ? "orange"
                            : "red"
                        }}
                    >
                        {getAgeCategory(age)}
                    </td>
                );
            }}}
        />
        <GridColumn field="email" title="Email" width="200px" cells={{data:(EditableCell)}}  />
        <GridColumn field="department" title="Department" width="150px" cells={{data:(EditableCell)}} />
        <GridColumn field="role" title="Role" width="180px" cells={{data:(EditableCell)}} />
        <GridColumn field="salary" title="Salary" width="100px" cells={{data:(EditableCell)}} />
        <GridColumn field="country" title="Country" width="120px" cells={{data:(EditableCell)}} />
        <GridColumn field="joinDate" title="Join-Date" width="120px" cells={{data:(EditableCell)}} />
        <GridColumn field="performance" title="Performance" width="100px" cells={{data:(EditableCell)}} />
        {/* <GridColumn field="status" title="Status" width="110px" locked={true} cells={{data:(EditableCell)}} /> */}
        {/* <GridColumn
            title="Status"
            width="110px"
            // locked={true}
            cells={{
                data:(props) => (
                    
                    <td>
                        <span
                            style={{
                                padding:"4px 10px",
                                borderRadius: "10px",
                                background:
                                    props.dataItem.status === "Active"
                                    ? "#b9f0cc"
                                    : props.dataItem.status === "On Leave"
                                        ? "#fceca9"
                                        : "#fac5c5",
                                color:
                                    props.dataItem.status === "Active"
                                    ? "#15803d"
                                    : props.dataItem.status === "On Leave"
                                        ? "#b45309"
                                        : "#b91c1c",
                                fontWeight: 600,
                                fontSize:"12px",
                            }}
                        >
                            {props.dataItem.status}
                        </span>
                    </td>
                )
            }}
        />
        <GridColumn
            title="Actions"
            width="160px"
            // locked={true}
            cells={{
                data: (props) => (
                    <td>
                        <div style={{display:"flex",gap:"10px"}}>
                            <Button 
                                themeColor="dark" 
                                size="small"
                                onClick={() => handleEdit(props.dataItem)}
                            >
                                Edit
                            </Button>

                            <Button 
                                themeColor="error" 
                                size="small"
                                onClick={() => handleDelete(props.dataItem.id)}
                            >
                                Delete
                            </Button>
                        </div>
                    </td>
                )
            }}
        />  
    </Grid> */} 



//Inplace of EmployeeDrawer

{/* {showDialog && (
        <div className="fixed inset-0 bg-black/30 z-50 flex justify-end">
            <div className="w-[450px] h-full bg-white shadow-2xl overflow-y-auto p-6 ">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">
                        {editEmployee ? "Edit Employee" : "Create Employee"}
                    </h2>

                    <Button
                        onClick={() => {
                            SetShowDialog(false);
                            setEditEmployee(null);
                            reset(defaultEmployeeForm);
                        }}
                    >
                        Close
                    </Button>
                </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        
                        <Controller 
                            name="name"
                            control={control}
                            rules={{required:"name is required"}}
                            render={({field}) => (
                                <Input
                                    type="text"
                                    placeholder="Enter Name"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />

                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name.message}
                            </p>
                        )}

                        <Input
                            value={
                                dob
                                ? calculateAge(dob).toString()
                                : ""
                            }
                            disabled
                        />

                        <Controller 
                            name="dob"
                            control={control}
                            rules={{required:"DOB is required"}}
                            render={({field}) => (
                                <DatePicker
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.value)}
                                />
                            )}  
                        />

                        <Controller 
                            name="email"
                            control={control}
                            rules={{required:"email is required"}}
                            render={({field}) => (
                                <Input
                                    type="email"
                                    placeholder="Enter Email"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />

                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email.message}
                            </p>
                        )}

                        <Controller
                            name="department"
                            control={control}
                            rules={{required:"Please Mention Department"}}
                            render={({field}) => (
                                <DropDownList
                                    data={departmentOption}
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.value)}
                                />
                            )}
                        />

                        {errors.department && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.department.message}
                            </p>
                        )}

                        <Controller 
                            name="role"
                            control={control}
                            rules={{required:"role is required"}}
                            render={({field}) => (
                                <Input
                                    type="text"
                                    placeholder="Enter your Role"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />
                        
                        {errors.role && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.role.message}
                            </p>
                        )}

                        <Controller
                            name="status"
                            control={control}
                            rules={{required:"Define Status"}}
                            render={({field}) => (
                                <DropDownList
                                    data={statusOptions}
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.value)}
                                />
                            )}  
                        />

                        {errors.status && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.status.message}
                            </p>
                        )}

                        <Controller 
                            name="joinDate"
                            control={control}
                            rules={{required:"JoinDate is required"}}
                            render={({field}) => (
                                <Input
                                    type="text"
                                    placeholder="Enter JoinDate"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />

                        {errors.joinDate && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.joinDate.message}
                            </p>
                        )}

                        <Controller 
                            name="country"
                            control={control}
                            rules={{required:"Country name is required"}}
                            render={({field}) => (
                                <Input
                                    type="text"
                                    placeholder="Enter Country name"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />

                        {errors.country && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.country.message}
                            </p>
                        )}

                        <Controller 
                            name="salary"
                            control={control}
                            rules={{required:"Salary is required"}}
                            render={({field}) => (
                                <Input
                                    type="text"
                                    placeholder="Enter Salary"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />

                        {errors.salary && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.salary.message}
                            </p>
                        )}

                        <Controller 
                            name="performance"
                            control={control}
                            render={({field}) => (
                                <Input
                                    type="text"
                                    placeholder="Enter Performance"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />


                        {errors.performance && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.performance.message}
                            </p>
                        )}

                        <Controller 
                            name="avatar"
                            control={control}
                            render={({field}) => (
                                <Input
                                    type="text"
                                    placeholder="Paste Avatar URL"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                />
                            )}
                        />

                        {errors.avatar && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.avatar.message}
                            </p>
                        )}
                    </div>

                    <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
                        <Button
                            onClick={() => {
                                SetShowDialog(false);
                                setEditEmployee(null);
                            }}
                        >Cancel</Button>
                        <Button themeColor="primary" type="submit">Save</Button>
                    </div>
                </form>
            </div>
        </div>
        // <Dialog 
        //     title={editEmployee ? "Edit Employee" : "Create New Employee"}
        //     onClose={() => SetShowDialog(false)}
        // >
            
        // </Dialog>
    )} */}

    

//Inplace of EmployeeChart

 {/* <div className="chart-card">
        <div className="top-controls">
            <DropDownList
                data={["column","pie","donut"]}
                value={chartType}
                onChange={(e) => setChartType(e.value)}
                style={{ width : "200px", marginTop: "20px",marginBottom: "20px", background:"#2196F3"}}
            />

            <Button
                style={clearBtn}
                onClick={() => {
                    setSearch("");
                    setCategoryFilter([]);
                    setAgeRange([0,100]);
                }}
            >
                Reset Filters
            </Button>
        </div>
        
        <div className="filter-card">
            <div className="filter-header">
                <span>🎯 Age Range</span>
                <span className="range-value">
                    {Math.round(ageRange[0])} - {Math.round(ageRange[1])}
                </span>
            </div>

                <Slider 
                min={0}
                max={100}
                value={ageRange[1]}
                onChange={(e) => {
                    setAgeRange([0, Math.round(e.value)]);
                }}
            />

            {/* <RangeSlider
                min={0}
                max={100}
                value={ageRange}
                onChange={(e) => setAgeRange(e.value)}
            /> */}
        {/* </div>
        
        <Chart 
            style={{height : 300}} 
            transitions={true}
            onSeriesClick={(e) => {
                const clicked = e.category;

                setCategoryFilter((prev) => {
                    if(prev.includes(clicked)){
                        return prev.filter((c) => c !== clicked);   //Remove
                    }else{ 
                        return[...prev,clicked];   //ADD
                    }
                });
                // const category = e.category || e.point.category ;
                // setSelectedcategory(prev =>
                //     prev === category ? "" : category
                // );
                //     setDataState(prev => ({
                //     ...prev,
                //     skip:0,
                //     filter: undefined
                // }));
            }}
        >

            <ChartTooltip visible={true} />
            <ChartTitle text="Users By Category" />

            {chartType === "column" &&  (
                <>
                    <ChartCategoryAxis>
                        <ChartCategoryAxisItem categories={categoryData.map(d => d.category)} />
                    </ChartCategoryAxis>

                    <ChartSeries>
                        <ChartSeriesItem
                            type="column"
                            data={categoryData}
                            labels={{visible:true}}
                            field="count"
                            categoryField="category"
                            colorField="color"
                            // animation={{ duration: 500 }}
                        //     onClick={(e:any) => {
                        //         const category = e.category || e.point.category ;
                        //         setSelectedcategory(prev =>
                        //             prev === category ? "" : category
                        //         );
                        //          setDataState(prev => ({
                        //             ...prev,
                        //             skip:0,
                        //             filter: undefined
                        //         }));
                        //     }}
                        />
                    </ChartSeries>
                </>
            )}
            {(chartType === "pie" || chartType === "donut") && (
                <ChartSeries>
                    <ChartSeriesItem
                        type={chartType}
                        data={categoryData}
                        field="count"
                        categoryField="category"
                        colorField="color"
                        labels={{visible:true}}
                        // onClick={(e:any) => {
                        //     const category = e.category || e.point.category ;;
                        //     setSelectedcategory(prev =>
                        //         prev === category ? "" : category
                        //     );
                        //     setDataState(prev => ({
                        //         ...prev,
                        //         skip:0,
                        //         filter: undefined
                        //     }));
                        // }}
                    />
                </ChartSeries>
            )}               
        </Chart>
    </div> */}


//Inplace of Recent Employees or below it:

// {/* <div className="grid-card">
//     {/* FILTER BAR */}
//     <div className="filter-bar-style">

//         <Button
//             style={{
//                 ...addBtn,
//                 background: hover ? "#2563eb" : "#3b82f6"
//             }}
//             onMouseEnter={() => setHover(true)}
//             onMouseLeave={() => setHover(false)}
//             // themeColor="primary"
//             onClick={() => {
//                 setEditEmployee(null); //reset edit mode
//                 reset(defaultEmployeeForm); //clear form 
//                 SetShowDialog(true);
//             }}>Add Employee
//         </Button>

//         <div className="relative flex-1">
//             <Input
//                 placeholder="Search by name or email or category..."
//                 value={search}
//                 className="input-style pr-12"
//                 onChange={(e) => {
//                     setSearch(String(e.target.value || ""));

//                     setDataState(prev => ({
//                         ...prev,
//                         skip:0,
//                         filter: undefined
//                     }));
//                 }}
//             />

//             {
//                 showFilters && (
//                     <div
//                         ref={filterRef} 
//                         className="absolute z-50 mt-2 right-0 w-72 bg-white border rounded-xl shadow-lg p-4"
//                     >
//                         <div className="space-y-3">
//                             <div>
//                                 <label className="text-sm font-medium">
//                                     Department:
//                                 </label>

//                                 <DropDownList
//                                     data={["All Departments",...departmentOption]}
//                                     value={departmentFilter}
//                                     onChange={(e) => setDepartmentFilter(e.value)}
//                                 />
//                             </div>

//                             <div>
//                                 <label className="text-sm font-medium">
//                                     Status:
//                                 </label>

//                                 <DropDownList
//                                     data={["All Status",...statusOptions]}
//                                     value={statusFilter}
//                                     onChange={(e) => setStatusFilter(e.value)}
//                                 />
//                             </div>

//                             <div>
//                                 <label className="text-sm font-medium">
//                                     Gender:
//                                 </label>

//                                 <DropDownList
//                                     data={["All Gender",...genderOption]}
//                                     value={genderFilter}
//                                     onChange={(e) => setGenderFilter(e.value)}
//                                 />
//                             </div>

//                             <div className="">
//                                 <div className="flex justify-between">
//                                     <label className="text-sm font-medium">
//                                         Salary Range:
//                                     </label>
//                                     <span className="text-sm">
//                                         {/* ₹{Math.round(salaryRange.start)} - ₹{Math.round(salaryRange.end)} */}
//                                         {formatSalary(salaryRange.start)} - {formatSalary(salaryRange.end)}
//                                     </span>
//                                 </div>

//                                 <RangeSlider
//                                     min={0}
//                                     max={200000}
//                                     value={salaryRange}
//                                     // step={1000}
//                                     // largeStep={5000}
//                                     onChange={(e) => setSalaryRange({
//                                         start: Math.round(e.value.start / 1000) * 1000,
//                                         end: Math.round(e.value.end / 1000) * 1000,
//                                     })}
//                                 />
//                             </div>

//                             <div className="">
//                                 <div className="flex justify-between">
//                                     <label className="text-sm font-medium">
//                                         Performance:
//                                     </label>
//                                     <span className="text-sm">
//                                         {Math.round(performanceRange.start)} - {Math.round(performanceRange.end)}
//                                     </span>
//                                 </div>

//                                 <RangeSlider
//                                     min={0}
//                                     max={100}
//                                     value={performanceRange}
//                                     onChange={(e) => setPerformanceRange(e.value)}
//                                 />
//                             </div>

//                         </div>
//                     </div>
//                 )

//             }

//             <button 
//                 type="button"
//                 ref={buttonRef}
//                 onClick={() => setShowFilters(!showFilters)}
//                 className="absolute right-3 top-1/2 -translate-y-2/4 text-slate-500 hover:text-slate-700"
//             >
//                 <FiFilter size={18}/>
//             </button>
//         </div>

//         <Button
//             style={clearBtn}
//             onClick={() => {
//                 setSearch("");
//                 setCategoryFilter([]);

//                 setDepartmentFilter("All Departments");
//                 setStatusFilter("All Status");
//                 setGenderFilter("All Gender");
//                 setAgeRange([0,100]);

//                 setSalaryRange({start:0,end:200000});
//                 setPerformanceRange({start:0,end:100})
//             }}
//         >
//             Reset Filters
//         </Button>
//     </div>
    

//     {/* CHIPS */}
//     <div className="chip-container">

//         {/* Search Chip */}
//         {search && (
//             <div className="chip">
//                 {search}
//                 <span onClick={() => setSearch("")}>❌</span>
//             </div>
//         )}

//         {/* Category Chips */}
//         {categoryFilter.map((cat) => (
//             <div key={cat} className="chip">
//                 {cat}
//                 <span 
//                     onClick={() => 
//                         setCategoryFilter(prev => prev.filter(c => c !== cat))
//                     }
//                 >
//                 ❌
//                 </span>
//             </div>
//         ))}

//         {/* AgeRange chips */}
//         {(ageRange[0] !== 0 || ageRange[1] !== 100) && (
//             <div className="chip">
//                 Age: {ageRange[0]} - {ageRange[1]} Years
//                 <span
//                     onClick={() => setAgeRange([0,100])}
//                 >
//                     ❌
//                 </span>
//             </div>
//         )}

//         {/* Filters Chips */}
//         {departmentFilter !== "All Departments" && (
//             <div className="chip">
//                 Department: {departmentFilter}
//                 <span
//                     onClick={() => setDepartmentFilter("All Departments")}
//                 >
//                     ❌
//                 </span>
//             </div>
//         )}

//         {statusFilter !== "All Status" && (
//             <div className="chip">
//                 Status: {statusFilter}
//                 <span
//                     onClick={() => setStatusFilter("All Status")}
//                 >
//                     ❌
//                 </span>
//             </div>
//         )}
        
//         {genderFilter !== "All Gender" && (
//             <div className="chip">
//                 Gender: {genderFilter}
//                 <span
//                     onClick={() => setGenderFilter("All Gender")}
//                 >
//                     ❌
//                 </span>
//             </div>
//         )}

//         {(salaryRange.start !== 0 || salaryRange.end !== 200000) && (
//             <div className="chip">
//                 Salary: ₹{salaryRange.start} - ₹{salaryRange.end}
//                 <span
//                     onClick={() => setSalaryRange({start:0,end:200000})}
//                 >
//                     ❌
//                 </span>
//             </div>
//         )}

//         {(performanceRange.start !== 0 || performanceRange.end !== 100) && (
//             <div className="chip">
//                 Performance: ₹{Math.round(performanceRange.start)} - ₹{Math.round(performanceRange.end)}
//                 <span
//                     onClick={() => setPerformanceRange({start:0,end:100})}
//                 >
//                     ❌
//                 </span>
//             </div>
//         )}
//     </div>

//     {/* <span className={{margin:"2px 0 ",marginBottom:"5px", display:"flex", gap:"8px", flexWrap:"wrap"}}>
//     </span> */}

//     {/* GRID */}


//     <EmployeeGrid 
//         result={result}
//         calculateAge={calculateAge}
//         handleDelete={handleDelete}
//         handleEdit={handleEdit}
//         handleItemChange={handleItemChange}
//         dataState={dataState}
//         setDataState={setDataState}
//         // EditableCell={EditableCell}
//         setShowDeleteDialog={setShowDeleteDialog}
//         setDeleteEmployeeId={setDeleteEmployeeId}
//         handleview={handleview}
//     />

//     <EmployeeDrawer
//         showDialog={showDialog}
//         editEmployee={editEmployee}
//         SetShowDialog={SetShowDialog}
//         setEditEmployee={setEditEmployee}
//         reset={reset}
//         handleSubmit={handleSubmit}
//         onSubmit={onSubmit}
//         control={control}
//         dob={dob}
//         calculateAge={calculateAge}
//         departmentOption={departmentOption}
//         statusOptions={statusOptions}
//         genderOptions={genderOption}
//         errors={errors}
//     />

//     <EmployeesViewDetails
//         employee={selectedEmployee}
//         show={showDetails}
//         onClose={() => setShowDetails(false)}
//         age={calculateAge}
//         getAgeCategory={getAgeCategory}
//     />
// </div>    */}


    // {
    //     showDeleteDialog && (
    //         <Dialog
    //             title={"Confirm Delete"}
    //             onClose={() => setShowDeleteDialog(false)}
    //         >
    //             <p
    //                 style={{
    //                     margin: "25px",
    //                     fontSize: "15px",
    //                     textAlign: "center",
    //                 }}
    //             >
    //                 Are you sure you want to Delete?
    //             </p>

    //             <div
    //                 style={{
    //                     display: "flex",
    //                     justifyContent: "flex-end",
    //                     gap: "10px",
    //                     marginTop:"30px"
    //                 }}
    //             >
    //                 <Button
    //                     onClick={() => setShowDeleteDialog(false)}
    //                 >
    //                     Cancel
    //                 </Button>

    //                 <Button
    //                     themeColor="error"
    //                     onClick={confirmDelete}
    //                 >
    //                     Delete
    //                 </Button>
    //             </div>
    //         </Dialog>
    //     )
    // } 




//-----------------------All Logic is maybe same Just UI part is not here-----------------------------
//-------------------------------For UI See above commented codes-------------------------------------

// import { Button } from "@progress/kendo-react-buttons";
// // import { Dialog } from "@progress/kendo-react-dialogs";
// // import { Grid, GridColumn } from "@progress/kendo-react-grid";
// import { Input, RangeSlider, type Range } from "@progress/kendo-react-inputs";
// import { useEffect, useMemo, useRef, useState } from "react";
// import { process, type State } from "@progress/kendo-data-query";
// // import { DropDownList } from "@progress/kendo-react-dropdowns";
// // import { DatePicker } from "@progress/kendo-react-dateinputs";
// // import { Chart, ChartCategoryAxis, ChartCategoryAxisItem, ChartSeries, ChartSeriesItem, ChartTitle, ChartTooltip } from "@progress/kendo-react-charts";
// // import { align, Color } from "@progress/kendo-drawing";
// import "../../styles/UserUi.css"
// import type { Employee, EmployeeFormData } from "../../types/employee";
// import { getEmployees, saveEmployees } from "../../services/employeeService";
// import { defaultEmployeeForm } from "../../constants/defaultEmployeeForm";
// import { useForm } from "react-hook-form";
// import EmployeeGrid from "../../components/Employees/EmployeeGrid";
// import EmployeeDrawer from "../../components/Employees/EmployeeDrawer";
// // import EmployeeChart from "../charts/EmployeeAgeCatgoryChart";
// import { Dialog } from "@progress/kendo-react-dialogs";
// import DashboardStats from "../../components/Dashboard/DashboardStats";
// import ChartsSection from "../../components/charts/ChartsSection";
// // import { count } from "@progress/kendo-data-query/dist/npm/array.operators";
// import { DropDownList } from "@progress/kendo-react-dropdowns";
// import { FiFilter } from "react-icons/fi";
// import EmployeesViewDetails from "../../components/Employees/EmployeesViewDetails";
// import RecentEmployees from "../../components/Employees/RecentEmployees";


// const formatSalary = (salary:number) => 
//     `₹${salary.toLocaleString()}`;



// export default function UserUI() {

//     const [employees,setEmployees] = useState<Employee[]>([]);

//     useEffect(() => {
//         const data = getEmployees();
//         setEmployees(data);
//     },[]);

//     // console.log(employees)

//     const [showDialog, SetShowDialog] = useState(false);
//     const [editEmployee, setEditEmployee] = useState<Employee | null>(null);
//     const{
//         handleSubmit,
//         reset,
//         watch,
//         control,
//         formState: {errors}
//     } = useForm<EmployeeFormData>({defaultValues: defaultEmployeeForm});

//     const dob = watch("dob");

//     const [ dataState, setDataState] = useState<State>({
//         skip: 0,
//         take: 10,
//         filter: undefined
//     });

//     // const [errors, setErrors] = useState<ErrorType>({});
//     // const [editId, setEditId] = useState<number | null>(null);
//     const [chartType,setChartType] = useState("column");
//     // const [selectedCategory,setSelectedcategory] = useState("");
//     const [search,setSearch] = useState("");
//     const [categoryFilter,setCategoryFilter] = useState<string[]>([]);
//     const [ageRange,setAgeRange] = useState<[number,number]>([0,100]);
//     const [hover, setHover] = useState(false);
//     const [showDeleteDialog,setShowDeleteDialog] = useState(false);
//     const [deleteEmployeeId, setDeleteEmployeeId] = useState<number | null>(null);
//     const [showFilters,setShowFilters] = useState(false);

//     const [departmentFilter,setDepartmentFilter] = useState("All Departments");
//     const [statusFilter,setStatusFilter] = useState("All Status");
//     const [genderFilter,setGenderFilter] = useState("All Gender");

//     const [salaryRange,setSalaryRange] = useState<Range>({
//         start: 0,
//         end: 200000,
//     });
//     const [performanceRange,setPerformanceRange] = useState<Range>({
//         start: 0,
//         end: 100,
//     });

//     const [showDetails,setShowDetails] = useState(false);
//     const [selectedEmployee,setSelectedEmployee] = useState<Employee | null>(null);

//     const handleview = (employee: Employee) => {
//         setSelectedEmployee(employee);
//         setShowDetails(true);
//     }


//     //Logic to close any dialog model from outside click:

//     const filterRef =  useRef<HTMLDivElement>(null);
//     const buttonRef = useRef<HTMLButtonElement>(null);

//     useEffect(() => {
//         const handleClickOutside = (event:MouseEvent) => {
//             // console.log("cliked",event.target)
//             if(
//                 filterRef.current &&
//                 !filterRef.current.contains(event.target as Node) &&
//                 buttonRef.current &&
//                 !buttonRef.current.contains(event.target as Node)
//             ) {
//                 setShowFilters(false);
//             }
//         };

//         document.addEventListener("click",handleClickOutside);

//         return () => {
//             document.removeEventListener(
//                 "click",
//                 handleClickOutside
//             )
//         };
//     },[]);

//     const onSubmit = (data:EmployeeFormData) => {

//         if (editEmployee) {
//             //Update Mode
//             const updatedEmplyees = employees.map((employee) =>
//                 employee.id === editEmployee.id
//                     ? { ...employee, 
//                         name: data.name, 
//                         email: data.email, 
//                         dob: data.dob,
//                         gender: data.gender,
//                         department: data.department,
//                         role: data.role,
//                         status: data.status,
//                         joinDate: data.joinDate,
//                         country: data.country,
//                         salary: data.salary,
//                         performance: data.performance,
//                         avatar: data.avatar
//                     }
//                     : employee
//             );

//             setEmployees(updatedEmplyees);
//             saveEmployees(updatedEmplyees);

//         } else {
//             // Add mode
//             const newEmployee:Employee = {
//                 id: employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1,
//                 name: data.name,
//                 // age: data.age!,  //already calculated
//                 email: data.email,
//                 dob: data.dob,
//                 gender: data.gender,

//                 department: data.department,
//                 role: data.role,
//                 status: data.status,

//                 joinDate: data.joinDate,
//                 country: data.country,

//                 salary: data.salary,
//                 performance: data.performance,
                
//                 avatar: data.avatar,
//             };

//             // console.log("new",newEmployee)
//             setEmployees([...employees, newEmployee]);
//             saveEmployees([...employees, newEmployee])
//         };
        

//         //ResetEverything
//         reset(defaultEmployeeForm);
//         setEditEmployee(null);
//         SetShowDialog(false);
//     };

//     const handleDelete = (id: any) => {
//         const filterdEmployees = employees.filter((employee) => employee.id !== id);
//         setEmployees(filterdEmployees);
//         saveEmployees(filterdEmployees);
//     }

//     const confirmDelete = () => {
//         if (deleteEmployeeId !== null) {
//             handleDelete(deleteEmployeeId);
//             setDeleteEmployeeId(null);
//             setShowDeleteDialog(false);
//         }
//     };

//     const handleEdit = (employee: Employee) => {    
//         setEditEmployee(employee);

//         reset(employee);

//         SetShowDialog(true);
//     }

//     // const ageOptions = [18, 20, 25, 30, 35, 40, 45, 49, 50];
    
//     const calculateAge = (dob:Date) => {
//         if (dob > new Date()) {
//             return 0; // or throw error
//         }
//         const today = new Date();
//         let age = today.getFullYear() - dob.getFullYear();
        
//         const monthDiff = today.getMonth() - dob.getMonth();
        
//         if(
//             monthDiff < 0 ||
//             (monthDiff === 0 && today.getDate() < dob.getDate())
//         ){
//             age--;
//         }
        
//         return age; 
//     };
    
//     const getAgeCategory = (age:number) => {
//         if(age < 25) return "Young";
//         if(age < 40) return "Adult";
//         return "Senior";
//     };
    
//     const processedEmployees = employees.map((employee) => {
//         const age = employee.dob ? calculateAge(new Date(employee.dob)) : null;
        
//         return{
//             ...employee,
//             age,
//             category: age !== null ? getAgeCategory(age) : ""
//         };
//     });
    
//     // const result = process(processedUsers, dataState);

//     // const handleEditClick = (user: User) => {
//     //     setEditId(user.id);
//     // }

//     const handleItemChange = (e:any) => {
//         const updatedEmployee = employees.map((user) => 
//             user.id === e.dataItem.id
//                 ? {...user, [e.field]:e.value}
//                 : user
//         );

//         setEmployees(updatedEmployee);
//         saveEmployees(updatedEmployee);
//     }

//     // const EditableCell = (props:any) => {
//     //     const isEditing = props.dataItem.id === editId;

//     //     return(
//     //         <td>
//     //             {isEditing ? (
//     //                 <Input
//     //                     value={props.dataItem[props.field] || ""}
//     //                     onChange={(e) => 
//     //                         props.onChange({
//     //                             dataItem: props.dataItem,
//     //                             field: props.field,
//     //                             value: e.target.value
//     //                         })
//     //                     }
//     //                 />
//     //             ):(
//     //                 props.dataItem[props.field]
//     //             )}
//     //         </td>
//     //     );
//     // };

//     // const activeCategory = selectedCategory ?? "";

//     const filteredEmployees = processedEmployees.filter((employee) => {
//         const searchText = search.toLowerCase();

//         const matchesSearch = 
//             employee.name.toLowerCase().includes(searchText) ||
//             employee.email.toLowerCase().includes(searchText) ||
//             employee.category.toLowerCase().includes(searchText) ||
//             employee.department.toLowerCase().includes(searchText) ||
//             employee.role.toLowerCase().includes(searchText) ||
//             employee.country.toLowerCase().includes(searchText) ||
//             employee.status.toLowerCase().includes(searchText) ||
//             employee.gender.toLowerCase().includes(searchText);
        
//         const age = employee.dob ? calculateAge(employee.dob) : null ;
//         const category = age !== null ? getAgeCategory(age) : "";

//         const matchesCategory =
//             categoryFilter.length > 0
//                 ? categoryFilter.includes(category)
//                 : true;
        
//         const matchesAgeRange = 
//             age !== null &&
//             age >= ageRange[0] &&
//             age <= ageRange[1];

//         const matchesDepartment = 
//             departmentFilter === "All Departments" ||
//             employee.department === departmentFilter;

//         const matchesStatus =
//             statusFilter === "All Status" ||
//             employee.status === statusFilter;

//         const matchesGender =
//             genderFilter === "All Gender" ||
//             employee.gender === genderFilter;

//         const salary = employee.salary ?? 0;

//         const matchesSalary =
//             salary >= salaryRange.start &&
//             salary <= salaryRange.end;

//         const performance = employee.performance ?? 0;

//         const matchesPerformance = 
//             performance >= performanceRange.start &&
//             performance <= performanceRange.end;


//         // const matchesCategory = 
//         //     selectedCategory === "" || user.category === selectedCategory;

//         return matchesSearch && matchesCategory && matchesAgeRange && 
//                matchesDepartment && matchesStatus && matchesGender && 
//                matchesSalary && matchesPerformance;
//     }); 

//     const result = process(filteredEmployees, dataState);

//     const chartUsers = processedEmployees.filter((employee) => {
//         const searchtext = search.toLowerCase();

//         const matchesSearch =
//             employee.name.toLowerCase().includes(searchtext) ||
//             employee.email.toLowerCase().includes(searchtext);

//         const matchesAge = 
//             employee.age !== null &&
//             employee.age >= ageRange[0] &&
//             employee.age <= ageRange[1];
        
//         return matchesSearch && matchesAge;
//     });
    
// //-------------------------------------For charts------------------------------------------

//     const categoryData = useMemo(() => {
//         // const data = ["Young","Adult","Senior"].map((cat) => {
//         //     const count = filteredUsers.filter((u) => {
//         //         const age = u.dob ? calculateAge(u.dob) : null;
//         //         return age !== null && getAgeCategory(age) === cat;
//         //     }).length;

//         //     return{
//         //         category: cat,
//         //         count,
//         //         color: CategoryFilter.includes(cat) ? "#ff4d4f" : "#ccd"
//         //     };
//         // });
//         const data = [
//             {category : "Young", count : 0, baseColor: "#4CAF50"},
//             {category : "Adult", count : 0, baseColor: "#2196F3"},
//             {category : "Senior", count : 0, baseColor: "#F44336"}
//         ];
        
//         chartUsers.forEach((user) => {
//             if (user.category === "Young") data[0].count++;
//             if (user.category === "Adult") data[1].count++;
//             if (user.category === "Senior") data[2].count++;
//         });

//         //Highlight Logic
//         return data.map((item) => ({
//             ...item,
//             color: categoryFilter.length === 0
//                 ? item.baseColor       // nothing selected → normal
//                 : categoryFilter.includes(item.category)   
//                 ? item.baseColor      // selected → strong
//                 : "#d3d3d3"        // not selected → faded
//         }));
//     },[chartUsers,categoryFilter]);

//     // console.log("categoryFilter:", categoryFilter);

//     const averageAge = useMemo(() =>{
//         const validEmployees = filteredEmployees.filter(u => u.age !== null);

//         if(validEmployees.length === 0) return 0;

//         const total = validEmployees.reduce((sum,user) => sum + (user.age || 0),0);

//         return Math.round(total / validEmployees.length);
//     },[filteredEmployees]);
    

//     // const StatCard = ({ title,value }: any) => (
//     //     <div className="stat-card">
//     //         <p style={{opacity: 0.7}}>{title}</p>
//     //         <h2>{value}</h2>
//     //     </div>
//     // )


// //-----------------Employee Form Options----------------

//     const genderOption = [
//         "Male",
//         "Female"
//     ]

//     const statusOptions = [
//         "Active",
//         "InActive",
//         "On Leave"
//     ];

//     const departmentOption = [
//         "Engineering/IT",
//         "HR",
//         "Design",
//         "Social Media",
//         "Marketing & Sales",
//     ];

// //-------------------------------------For charts------------------------------------------
    
//     const genderData = useMemo(() => {
//         const data = [
//             {
//                 gender: "Male",
//                 count:0,
//                 color: "#3b82f6",
//             },
//             {
//                 gender: "Female",
//                 count:0,
//                 color: "#ec4899",
//             },
//         ];

//         employees.forEach((emp) => {
//             if(emp.gender === "Male") data[0].count++;
//             if(emp.gender === "Female") data[1].count++;
//         });

//         return data;
//     },[employees]);


//     const departmentData = useMemo(() => {
//         const colors = [
//             "#3b82f6",
//             "#10b981",
//             "#f59e0b",
//             "#ef4444",
//             "#7a2bf0",
//         ];

//         return departmentOption.map((dept,index) => ({
//             category: dept,
//             count: employees.filter(
//                 emp => emp.department === dept
//             ).length,
//             color: colors[index]
//         }));
//     },[employees]);


//     const statusData = useMemo(() => [
//         {
//             category: "Active",
//             count: employees.filter(
//                 emp => emp.status === "Active" 
//             ).length,
//             color: "#22c55e"
//         },
//         {
//             category: "InActive",
//             count: employees.filter(
//                 emp => emp.status === "InActive" 
//             ).length,
//             color: "#f59e0b"
//         },
//         {
//             category: "On Leave",
//             count: employees.filter(
//                 emp => emp.status === "On Leave" 
//             ).length,
//             color: "#ef4444"
//         },
        
//     ],[employees]);


//     const SalaryData = useMemo(() => {
//         return [
//             {
//                 category: "Low",
//                 count: employees.filter(e => (e.salary ?? 0) < 40000).length,
//                 color: "#ef4444"
//             },
//             {
//                 category: "Medium",
//                 count: employees.filter(
//                     e => (e.salary ?? 0) >= 40000 &&
//                          (e.salary ?? 0) < 70000
//                 ).length,
//                 color: "#f59e0b"
//             },
//             {
//                 category: "High",
//                 count: employees.filter(e => (e.salary ?? 0) > 70000).length,
//                 color: "#10b981"
//             }
//         ];
//     },[employees])


//     const performanceData = useMemo(() => {
//         return [
//             {
//                 category: "Poor",
//                 count: employees.filter(e => (e.performance ?? 0) <= 50).length,
//                 color: "#ef4444"
//             },
//             {
//                 category: "Average",
//                 count: employees.filter(
//                     e => (e.performance ?? 0) > 50 &&
//                          (e.performance ?? 0) <= 70
//                 ).length,
//                 color: "#f59e0b"
//             },
//             {
//                 category: "Good",
//                 count: employees.filter(
//                     e => (e.performance ?? 0) > 70 &&
//                          (e.performance ?? 0) <= 85
//                 ).length,
//                 color: "#3b82f6"
//             },
//             {
//                 category: "Excellent",
//                 count: employees.filter(e => (e.performance ?? 0) > 85).length,
//                 color: "#16a34a"
//             }
            
//         ]
//     },[employees]);

// //-----------------------CSS Styles------------------------

//     const addBtn = {
//         // background: "#1a6ac5",
//         color: "#fff",
//         border: "none",
//         padding: "10px 16px",
//         borderRadius: "10px",
//         cursor: "pointer",
//         fontWeight: "500",
//         transition: "0.2s",
//         boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
//     }

//     const clearBtn = {
//         background: "#ff4d4f",
//         color: "#fff",
//         border: "none",
//         padding: "4px 8px",
//         borderRadius: "8px",
//         cursor: "pointer"
//     };

//     return (
//         <div className="page-style">

//             {/* HEADER */}
//             <h2 className="title-style">Employee DashBoard</h2>

//             <DashboardStats 
//                 employees={employees}
//                 avergaeAge={averageAge}
//             />

//             {/* STATS + CHART */}
//             <div className="top-section">
//                 {/* <div className="stats-container">
//                     <StatCard title="Total Employees" value={filteredEmployees.length} />
//                     <StatCard title="Average Age" value={averageAge} />
//                 </div> */}

//                 <ChartsSection 
//                     chartType={chartType}
//                     setChartType={setChartType}
//                     setSearch={setSearch}
//                     setCategoryFilter={setCategoryFilter}
//                     setAgeRange={setAgeRange}
//                     ageRange={ageRange}
//                     categoryData={categoryData}
//                     clearBtn={clearBtn}
//                     genderData={genderData}
//                     departmentData={departmentData}
//                     statusData={statusData}
//                     SalaryData={SalaryData}
//                     performanceData={performanceData}
//                 />
               
//             </div>  

//             <RecentEmployees
//                 employees={employees}
//             />

//         </div>
        
//     );
// }