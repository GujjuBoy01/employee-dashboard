import type { State } from "@progress/kendo-data-query";
import { Button } from "@progress/kendo-react-buttons";
import { Grid, GridColumn } from "@progress/kendo-react-grid";
import type { Employee } from "../../types/employee";
import { FaFemale, FaMale } from "react-icons/fa";
// import { ProgressBar } from "@progress/kendo-react-progressbars";
import PerformanceCells from "../grid-cellls/PerformanceCells";
import StatusBadge from "../ui/StatusBadge";

type EmployeeGridProps = {
    result: any;
    dataState: State;

    setDataState: (state: State) => void;

    handleItemChange: (e: any) => void;

    handleEdit: (employee: Employee) => void;

    handleDelete: (id: number) => void;

    calculateAge: (dob: Date) => number;
    
    // EditableCell: any;

    setShowDeleteDialog: any;
    setDeleteEmployeeId: (id: number) => void;
    handleview: (employee: Employee) => void;
};

const formatSalary = (salary:number) => 
    salary.toLocaleString("en-IN");

export default function EmployeeGrid(
    {
        result,
        dataState,
        setDataState,
        handleItemChange,
        handleEdit,
        // handleDelete,
        calculateAge,
        // EditableCell,
        setShowDeleteDialog,
        setDeleteEmployeeId,
        handleview
    }:EmployeeGridProps){
    
    return(
        <Grid data={result.data} total={result.total} {...dataState} sortable pageable pageSize={5}
            onDataStateChange={(e) => setDataState(e.dataState)}
            onItemChange={handleItemChange}
            style={{height:"670px",width:"100%",borderRadius:"10px"}}
            scrollable="scrollable"
        >
            <GridColumn field="id" title="ID" width="50px" />
            <GridColumn 
                field="name" 
                title="Name" 
                width="150px" 
                cells={{
                    data: (props) => (
                        <td 
                            className="hover:underline hover:underline-offset-2 hover:text-indigo-700 cursor-pointer"
                            onClick={() => handleEdit(props.dataItem)}
                        >
                            {props.dataItem.name}
                        </td>
                    )
                }}
            />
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
                field="gender" 
                title="Gender" 
                width="110px" 
                cells={{data:(props) => {
                    const g = props.dataItem.gender;
                    if(!g) return <td></td>;
                    const gender = String(g).toLowerCase();

                    if(gender === "male"){
                        return (
                            <td>
                                <span className={`inline-flex items-center gap-1 px-2 py-1 min-w-[77px] justify-center rounded-full text-xs font-semibold bg-blue-100 text-blue-700`}>
                                    <FaMale /> <span className="ml-1">Male</span>
                                </span>
                            </td>
                        )
                    }

                    if(gender === "female"){
                        return (
                            <td>
                                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-pink-100 text-pink-700`}>
                                    <FaFemale /> <span className="ml-1">Female</span>
                                </span>
                            </td>
                        )
                    }

                    // Fallback: show raw value if it's something else
                    return <td>{props.dataItem.gender}</td>
                }}}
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
            <GridColumn field="email" title="Email" width="200px"  />
            <GridColumn field="department" title="Department" width="150px" />
            <GridColumn field="role" title="Role" width="180px" />
            <GridColumn 
                field="salary" 
                title="Salary" 
                width="100px" 
                cells={{
                    data: (props) => (
                        <td>
                            ₹{formatSalary(props.dataItem.salary)}
                        </td>
                    )
                }}
            />
            <GridColumn field="country" title="Country" width="120px" />
            <GridColumn field="joinDate" title="Join-Date" width="120px" />
            {/* <GridColumn 
                field="joinDate" 
                title="Join-Date" 
                width="120px" 
                cells={{
                    data:(props) => (
                        <td>
                            {props.dataItem.joinDate
                                ? new Date(props.dataItem.joinDate).toLocaleDateString()
                                : ""
                            }
                        </td>
                    )
                }} 
            /> */}
            <GridColumn 
                field="performance" 
                title="Performance" 
                width="160px" 
                cells={{
                    data:(props) => (
                        <td>
                            <PerformanceCells
                                performance={props.dataItem.performance}
                            />
                        </td>
                    )
                }} 
            />
            
            <GridColumn 
                title="Avatar" 
                width="80px" 
                cells={{
                    data:(props) => (
                        <td>
                            <img
                                src={props.dataItem.avatar}
                                alt="avatar"
                                style={{
                                    width:"40px",
                                    height:"40px",
                                    borderRadius:"50%",
                                    objectFit: "cover",
                                }}
                            />
                        </td>
                    )
                }} 
            />
            {/* <GridColumn field="status" title="Status" width="110px" locked={true} /> */}
            <GridColumn
                title="Status"
                width="110px"
                locked={true}
                cells={{
                    data:(props) => (
                        <td {...props.tdProps}>
                            <StatusBadge
                                status={props.dataItem.status}
                            />
                        </td>
                    )
                }}
            />
            <GridColumn
                title="Actions"
                width="200px"
                locked={true}
                cells={{
                    data: (props) => (
                        <td {...props.tdProps}>
                            <div style={{display:"flex",gap:"10px"}}>
                                <Button 
                                    themeColor="dark" 
                                    size="small"
                                    onClick={() => handleEdit(props.dataItem)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    themeColor="info"
                                    size="small"
                                    onClick={() => handleview(props.dataItem)}
                                >
                                    View
                                </Button>

                                <Button 
                                    themeColor="error" 
                                    size="small"
                                    onClick={() => {
                                        setDeleteEmployeeId(props.dataItem.id);
                                        setShowDeleteDialog(true);
                                    }}
                                >
                                    Delete
                                </Button>
                            </div>
                        </td>
                    )
                }}
            />  
        </Grid>
    )
}



// Backup of code that changes:


{/* <GridColumn 
    field="performance" 
    title="Performance" 
    width="160px" 
    cells={{
        data:(props) => {

            const performance = props.dataItem.performance;

            const color = 
                performance >= 85
                    ? "#16a34a"
                    : performance >= 70
                        ? "#f59e0b"
                        : "#dc2626";
            
            return (
                <td>
                    <div className="flex items-center gap-2 px-2">
                        <div className="flex-1">
                            <ProgressBar 
                                // progressStyle={{color}}
                                // style={{fill:color}}
                                value={performance}
                                min={0}
                                max={100}
                            />
                        </div>

                        <span className="font-semibold text-sm min-w-[45px]"
                            style={{color}}  
                        >
                            {performance}%  
                        </span>
                    </div>
                </td>
            );
        }
    }}
/> */}

//  <GridColumn
//     title="Status"
//     width="110px"
//     locked={true}
//     cells={{
//         data:(props) => (
//             <td {...props.tdProps}>
//                 <span
//                     style={{
//                         display: "inline-flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         minWidth: "80px",
//                         padding: "4px 10px",
//                         borderRadius: "10px",
//                         background:
//                             props.dataItem.status === "Active"
//                             ? "#b9f0cc"
//                             : props.dataItem.status === "On Leave"
//                                 ? "#fceca9"
//                                 : "#fac5c5",
//                         color:
//                             props.dataItem.status === "Active"
//                             ? "#15803d"
//                             : props.dataItem.status === "On Leave"
//                                 ? "#b45309"
//                                 : "#b91c1c",
//                         fontWeight: 600,
//                         fontSize:"12px",
//                     }}
//                 >
//                     {props.dataItem.status}
//                 </span>
//             </td>
//         )
//     }}
// />