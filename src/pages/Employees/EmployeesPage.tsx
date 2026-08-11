import { Button } from "@progress/kendo-react-buttons";
import { DropDownList } from "@progress/kendo-react-dropdowns";
import { Input, RangeSlider, type Range } from "@progress/kendo-react-inputs";
import { FiFilter } from "react-icons/fi";
import EmployeeGrid from "../../components/Employees/EmployeeGrid";
import EmployeeDrawer from "../../components/Employees/EmployeeDrawer";
import EmployeesViewDetails from "../../components/Employees/EmployeesViewDetails";
import { Dialog } from "@progress/kendo-react-dialogs";
import { useEffect, useRef, useState } from "react";
import type { Employee, EmployeeFormData } from "../../types/employee";
import { getEmployees, saveEmployees } from "../../services/employeeService";
import { useForm } from "react-hook-form";
import { defaultEmployeeForm } from "../../constants/defaultEmployeeForm";
import { process, type State } from "@progress/kendo-data-query";
import { useLocation } from "react-router";
import { addActivityLog } from "../../services/activityLogService";
// import { exportToCSV } from "../../services/exportService";
// import { FaFileExport } from "react-icons/fa6";
import ExportButton from "../../components/common/ExportButton";


const formatSalary = (salary:number) => 
    `₹${salary.toLocaleString("en-IN")}`;


export default function EmployeesPage(){

    const [employees,setEmployees] = useState<Employee[]>([]);

    useEffect(() => {
        const data = getEmployees();
        setEmployees(data);
    },[]);

    // console.log("employees:", employees);

    const [showDialog, SetShowDialog] = useState(false);
    const [editEmployee, setEditEmployee] = useState<Employee | null>(null);
    const{
        handleSubmit,
        reset,
        watch,
        control,
        formState: {errors}
    } = useForm<EmployeeFormData>({defaultValues: defaultEmployeeForm});

    const dob = watch("dob");

    const [ dataState, setDataState] = useState<State>({
        skip: 0,
        take: 10,
        filter: undefined
    });

    const [search,setSearch] = useState("");
    const [categoryFilter,setCategoryFilter] = useState<string[]>([]);
    const [ageRange,setAgeRange] = useState<[number,number]>([0,100]);
    const [hover, setHover] = useState(false);
    const [showDeleteDialog,setShowDeleteDialog] = useState(false);
    const [deleteEmployeeId, setDeleteEmployeeId] = useState<number | null>(null);
    const [showFilters,setShowFilters] = useState(false);

    const [departmentFilter,setDepartmentFilter] = useState("All Departments");
    const [statusFilter,setStatusFilter] = useState("All Status");
    const [genderFilter,setGenderFilter] = useState("All Gender");

    const highestSalary =
        employees.length > 0
            ? Math.max(
                ...employees.map(emp => Number(emp.salary))
            )
            : 200000;

    const salaryRangeMax =
        Math.ceil(highestSalary / 50000) * 50000;

    const [salaryRange,setSalaryRange] = useState<Range>({
        start: 0,
        end: salaryRangeMax,
    });

    useEffect(() => {
        setSalaryRange({
            start: 0,
            end: salaryRangeMax,
        });
    },[salaryRangeMax]);

    const [performanceRange,setPerformanceRange] = useState<Range>({
        start: 0,
        end: 100,
    });

    const [showDetails,setShowDetails] = useState(false);
    const [selectedEmployee,setSelectedEmployee] = useState<Employee | null>(null);

    const handleview = (employee: Employee) => {
        setSelectedEmployee(employee);
        setShowDetails(true);
    };


    //Logic to close any dialog model from outside click:

    const filterRef =  useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const handleClickOutside = (event:MouseEvent) => {
            // console.log("cliked",event.target)
            if(
                filterRef.current &&
                !filterRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setShowFilters(false);
            }
        };

        document.addEventListener("click",handleClickOutside);

        return () => {
            document.removeEventListener(
                "click",
                handleClickOutside
            )
        };
    },[]);

    const location = useLocation();

    const selectedDepartmentFromAnalytics = location.state?.department;

    useEffect(() => {
        if(selectedDepartmentFromAnalytics){
            setDepartmentFilter(
                selectedDepartmentFromAnalytics
            );
        }
    },[selectedDepartmentFromAnalytics]);

    const onSubmit = (data:EmployeeFormData) => {

        if (editEmployee) {
            //Update Mode
            const updatedEmplyees = employees.map((employee) =>
                employee.id === editEmployee.id
                    ? { ...employee, 
                        name: data.name, 
                        email: data.email, 
                        dob: data.dob,
                        gender: data.gender,
                        department: data.department,
                        role: data.role,
                        status: data.status,
                        joinDate: data.joinDate,
                        country: data.country,
                        salary: Number(String(data.salary).replace(/,/g,"")),
                        performance: Number(data.performance),
                        avatar: data.avatar
                    }
                    : employee
            );

            setEmployees(updatedEmplyees);
            saveEmployees(updatedEmplyees);

            addActivityLog(
                "Employee Updated",
                data.name
            );

        } else {
            // Add mode
            const newEmployee:Employee = {
                id: employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1,
                name: data.name,
                // age: data.age!,  //already calculated
                email: data.email,
                dob: data.dob,
                gender: data.gender,

                department: data.department,
                role: data.role,
                status: data.status,

                joinDate: data.joinDate,
                country: data.country,

                salary: Number(String(data.salary).replace(/,/g,"")),
                performance: Number(data.performance),
                
                avatar: data.avatar,
            };

            // console.log("new",newEmployee)
            setEmployees([...employees, newEmployee]);
            saveEmployees([...employees, newEmployee]);

            addActivityLog(
                "Employee Added",
                newEmployee.name
            );
        };
        

        //ResetEverything
        reset(defaultEmployeeForm);
        setEditEmployee(null);
        SetShowDialog(false);
    };

    const handleDelete = (id: any) => {
        const employeeToDelete = employees.find(emp => emp.id === id);
        const filterdEmployees = employees.filter((employee) => employee.id !== id);
        setEmployees(filterdEmployees);
        saveEmployees(filterdEmployees);

        addActivityLog(
            "Employee Deleted",
            employeeToDelete?.name ?? "Unknown"
        );
    };

    const confirmDelete = () => {
        if (deleteEmployeeId !== null) {
            handleDelete(deleteEmployeeId);
            setDeleteEmployeeId(null);
            setShowDeleteDialog(false);
        }
    };

    const handleEdit = (employee: Employee) => {    
        setEditEmployee(employee);

        reset(employee);

        SetShowDialog(true);
    }

    // const ageOptions = [18, 20, 25, 30, 35, 40, 45, 49, 50];
    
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
    
    // const result = process(processedUsers, dataState);

    // const handleEditClick = (user: User) => {
    //     setEditId(user.id);
    // }

    const handleItemChange = (e:any) => {
        const updatedEmployee = employees.map((user) => 
            user.id === e.dataItem.id
                ? {...user, [e.field]:e.value}
                : user
        );

        setEmployees(updatedEmployee);
        saveEmployees(updatedEmployee);
    }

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

        const matchesDepartment = 
            departmentFilter === "All Departments" ||
            employee.department === departmentFilter;

        const matchesStatus =
            statusFilter === "All Status" ||
            employee.status === statusFilter;

        const matchesGender =
            genderFilter === "All Gender" ||
            employee.gender === genderFilter;

        const salary = employee.salary ?? 0;

        const matchesSalary =
            salary >= salaryRange.start &&
            salary <= salaryRange.end;

        const performance = employee.performance ?? 0;

        const matchesPerformance = 
            performance >= performanceRange.start &&
            performance <= performanceRange.end;


        // const matchesCategory = 
        //     selectedCategory === "" || user.category === selectedCategory;

        return matchesSearch && matchesCategory && matchesAgeRange && 
               matchesDepartment && matchesStatus && matchesGender && 
               matchesSalary && matchesPerformance;
    }); 

    // console.log("filters employees",filteredEmployees)

    const result = process(filteredEmployees, dataState);

//-----------------For Export Button--------------------
    const exportEmployees =
        filteredEmployees.map(emp => ({
            Name: emp.name,
            Email: emp.email,
            Dob: emp.dob,
            Age: emp.age,
            Category: emp.category,
            Gender: emp.gender,
            Department: emp.department,
            Role: emp.role,
            Status: emp.status,
            Country: emp.country,
            Salary: emp.salary,
            Performance: emp.performance,
            JoinDate: emp.joinDate,
        }))


//-----------------Employee Form Options----------------

    const genderOption = [
        "Male",
        "Female"
    ]

    const statusOptions = [
        "Active",
        "InActive",
        "On Leave"
    ];

    const departmentOption = [
        "Engineering/IT",
        "HR",
        "Design",
        "Social Media",
        "Marketing & Sales",
    ];


//-----------------------CSS Styles------------------------

    const addBtn = {
        // background: "#1a6ac5",
        color: "#fff",
        border: "none",
        padding: "10px 16px",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "500",
        transition: "0.2s",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }

    const clearBtn = {
        background: "#ff4d4f",
        color: "#fff",
        border: "none",
        padding: "8px 12px",
        borderRadius: "8px",
        cursor: "pointer"
    }; 

    return(
        <div style={{fontFamily:"sans-serif"}}>

            <div className="mb-6">
                <h1 className="text-3xl font-bold">
                    Employee Management
                </h1>

                <p className="text-slate-500 mt-1">
                    Manage employees, update records and track workforce data.
                </p>
            </div>
            
            <div className="grid-card">
                {/* FILTER BAR */}
                <div className="filter-bar-style">

                    <Button
                        style={{
                            ...addBtn,
                            background: hover ? "#2563eb" : "#3b82f6"
                        }}
                        onMouseEnter={() => setHover(true)}
                        onMouseLeave={() => setHover(false)}
                        // themeColor="primary"
                        onClick={() => {
                            setEditEmployee(null); //reset edit mode
                            reset(defaultEmployeeForm); //clear form 
                            SetShowDialog(true);
                        }}>Add Employee
                    </Button>

                    <div className="relative flex-1">
                        <Input
                            placeholder="Search by name or email or category..."
                            value={search}
                            className="input-style pr-12"
                            onChange={(e) => {
                                setSearch(String(e.target.value || ""));

                                setDataState(prev => ({
                                    ...prev,
                                    skip:0,
                                    filter: undefined
                                }));
                            }}
                        />

                        {
                            showFilters && (
                                <div
                                    ref={filterRef} 
                                    className="absolute z-50 mt-2 right-0 w-72 bg-white border rounded-xl shadow-lg p-4"
                                >
                                    <div className="space-y-3">
                                        <div>
                                            <label className="text-sm font-medium">
                                                Department:
                                            </label>

                                            <DropDownList
                                                data={["All Departments",...departmentOption]}
                                                value={departmentFilter}
                                                onChange={(e) => setDepartmentFilter(e.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="text-sm font-medium">
                                                Status:
                                            </label>

                                            <DropDownList
                                                data={["All Status",...statusOptions]}
                                                value={statusFilter}
                                                onChange={(e) => setStatusFilter(e.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="text-sm font-medium">
                                                Gender:
                                            </label>

                                            <DropDownList
                                                data={["All Gender",...genderOption]}
                                                value={genderFilter}
                                                onChange={(e) => setGenderFilter(e.value)}
                                            />
                                        </div>

                                        <div className="">
                                            <div className="flex justify-between">
                                                <label className="text-sm font-medium">
                                                    Salary Range:
                                                </label>
                                                <span className="text-sm">
                                                    {/* ₹{Math.round(salaryRange.start)} - ₹{Math.round(salaryRange.end)} */}
                                                    {formatSalary(salaryRange.start)} - {formatSalary(salaryRange.end)}
                                                </span>
                                            </div>

                                            <RangeSlider
                                                min={0}
                                                max={salaryRangeMax}
                                                value={salaryRange}
                                                // step={1000}
                                                // largeStep={5000}
                                                onChange={(e) => setSalaryRange({
                                                    start: Math.round(e.value.start / 1000) * 1000,
                                                    end: Math.round(e.value.end / 1000) * 1000,
                                                })}
                                            />
                                        </div>

                                        <div className="">
                                            <div className="flex justify-between">
                                                <label className="text-sm font-medium">
                                                    Performance:
                                                </label>
                                                <span className="text-sm">
                                                    {Math.round(performanceRange.start)} - {Math.round(performanceRange.end)}
                                                </span>
                                            </div>

                                            <RangeSlider
                                                min={0}
                                                max={100}
                                                value={performanceRange}
                                                onChange={(e) => setPerformanceRange(e.value)}
                                            />
                                        </div>

                                    </div>
                                </div>
                            )

                        }

                        <button 
                            type="button"
                            ref={buttonRef}
                            onClick={() => setShowFilters(!showFilters)}
                            className="absolute right-3 top-1/2 -translate-y-2/4 text-slate-500 hover:text-slate-700"
                        >
                            <FiFilter size={18}/>
                        </button>
                    </div>

                    <Button
                        style={clearBtn}
                        onClick={() => {
                            setSearch("");
                            setCategoryFilter([]);

                            setDepartmentFilter("All Departments");
                            setStatusFilter("All Status");
                            setGenderFilter("All Gender");
                            setAgeRange([0,100]);

                            setSalaryRange({start:0,end:salaryRangeMax});
                            setPerformanceRange({start:0,end:100})
                        }}
                    >
                        Reset Filters
                    </Button>
                </div>
                

                {/* CHIPS */}
                <div className="chip-container">

                    {/* Search Chip */}
                    {search && (
                        <div className="chip">
                            {search}
                            <span onClick={() => setSearch("")}>❌</span>
                        </div>
                    )}

                    {/* Category Chips */}
                    {categoryFilter.map((cat) => (
                        <div key={cat} className="chip">
                            {cat}
                            <span 
                                onClick={() => 
                                    setCategoryFilter(prev => prev.filter(c => c !== cat))
                                }
                            >
                            ❌
                            </span>
                        </div>
                    ))}

                    {/* AgeRange chips */}
                    {(ageRange[0] !== 0 || ageRange[1] !== 100) && (
                        <div className="chip">
                            Age: {ageRange[0]} - {ageRange[1]} Years
                            <span
                                onClick={() => setAgeRange([0,100])}
                            >
                                ❌
                            </span>
                        </div>
                    )}

                    {/* Filters Chips */}
                    {departmentFilter !== "All Departments" && (
                        <div className="chip">
                            Department: {departmentFilter}
                            <span
                                onClick={() => setDepartmentFilter("All Departments")}
                            >
                                ❌
                            </span>
                        </div>
                    )}

                    {statusFilter !== "All Status" && (
                        <div className="chip">
                            Status: {statusFilter}
                            <span
                                onClick={() => setStatusFilter("All Status")}
                            >
                                ❌
                            </span>
                        </div>
                    )}
                    
                    {genderFilter !== "All Gender" && (
                        <div className="chip">
                            Gender: {genderFilter}
                            <span
                                onClick={() => setGenderFilter("All Gender")}
                            >
                                ❌
                            </span>
                        </div>
                    )}

                    {(salaryRange.start !== 0 || salaryRange.end !== salaryRangeMax) && (
                        <div className="chip">
                            Salary: ₹{salaryRange.start} - ₹{salaryRange.end}
                            <span
                                onClick={() => setSalaryRange({start:0,end:salaryRangeMax})}
                            >
                                ❌
                            </span>
                        </div>
                    )}

                    {(performanceRange.start !== 0 || performanceRange.end !== 100) && (
                        <div className="chip">
                            Performance: ₹{Math.round(performanceRange.start)} - ₹{Math.round(performanceRange.end)}
                            <span
                                onClick={() => setPerformanceRange({start:0,end:100})}
                            >
                                ❌
                            </span>
                        </div>
                    )}
                </div>

                {/* <span className={{margin:"2px 0 ",marginBottom:"5px", display:"flex", gap:"8px", flexWrap:"wrap"}}>
                </span> */}

                {/* GRID */}

                <div className="flex gap-4 mb-4 justify-between">
                    <div className="flex gap-4">
                        <span>
                            Total Employees: {employees.length}
                        </span>

                        <span>|</span>
                        <span>
                            Filtered Results: {filteredEmployees.length}
                        </span>
                    </div>

                    <div>
                        <ExportButton
                            data={exportEmployees}
                            fileName="employees"
                        />
                        {/* <button 
                            className="flex items-center px-2 py-1 rounded-md bg-emerald-600 text-white hover:bg-green-800 gap-2"
                            onClick={() => 
                                exportToCSV(
                                    filteredEmployees,
                                    "employees"
                                )
                            }
                        >
                            Export CSV <FaFileExport/>
                        </button> */}
                    </div>    
                </div>
            
                <EmployeeGrid 
                    result={result}
                    calculateAge={calculateAge}
                    handleDelete={handleDelete}
                    handleEdit={handleEdit}
                    handleItemChange={handleItemChange}
                    dataState={dataState}
                    setDataState={setDataState}
                    // EditableCell={EditableCell}
                    setShowDeleteDialog={setShowDeleteDialog}
                    setDeleteEmployeeId={setDeleteEmployeeId}
                    handleview={handleview}
                />

                <EmployeeDrawer
                    showDialog={showDialog}
                    editEmployee={editEmployee}
                    SetShowDialog={SetShowDialog}
                    setEditEmployee={setEditEmployee}
                    reset={reset}
                    handleSubmit={handleSubmit}
                    onSubmit={onSubmit}
                    control={control}
                    dob={dob}
                    calculateAge={calculateAge}
                    departmentOption={departmentOption}
                    statusOptions={statusOptions}
                    genderOptions={genderOption}
                    errors={errors}
                />

                <EmployeesViewDetails
                    employee={selectedEmployee}
                    show={showDetails}
                    onClose={() => setShowDetails(false)}
                    age={calculateAge}
                    getAgeCategory={getAgeCategory}
                />
            </div>   

            
                {
                showDeleteDialog && (
                    <Dialog
                        title={"Confirm Delete"}
                        onClose={() => setShowDeleteDialog(false)}
                    >
                        <p
                            style={{
                                margin: "25px",
                                fontSize: "15px",
                                textAlign: "center",
                            }}
                        >
                            Are you sure you want to Delete?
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
                                onClick={() => setShowDeleteDialog(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                themeColor="error"
                                onClick={confirmDelete}
                            >
                                Delete
                            </Button>
                        </div>
                    </Dialog>
                )
            } 
        </div>
    )
}