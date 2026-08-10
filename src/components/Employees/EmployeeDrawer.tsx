import { Button } from "@progress/kendo-react-buttons";
import { DatePicker } from "@progress/kendo-react-dateinputs";
import { DropDownList } from "@progress/kendo-react-dropdowns";
import { Input } from "@progress/kendo-react-inputs";
import { Controller } from "react-hook-form";
import { defaultEmployeeForm } from "../../constants/defaultEmployeeForm";
import type { Employee, EmployeeFormData } from "../../types/employee";
import { FaChartBar, FaUser } from "react-icons/fa";
import { BiBriefcase } from "react-icons/bi";

type EmployeeDrawerProps = {
    showDialog: boolean;
    editEmployee: Employee | null ;
    SetShowDialog: any;
    setEditEmployee: any;
    reset: any;
    handleSubmit: any;
    onSubmit: (data: EmployeeFormData) => void;
    control: any;
    dob: Date| null;
    calculateAge: (dob: Date) => number;
    departmentOption: string[];
    statusOptions: string[];
    genderOptions: string[];
    errors: any;
};

export default function EmployeeDrawer(
    {
        showDialog,
        editEmployee,
        SetShowDialog, 
        setEditEmployee,
        reset,
        handleSubmit,
        onSubmit,
        control,
        dob,
        calculateAge,
        departmentOption,
        statusOptions,
        genderOptions,
        errors
    }:EmployeeDrawerProps){
    return(
        <div>
            {showDialog && (
                    <div className="fixed inset-0 bg-black/30 z-50 flex justify-end">
                        <div className="w-[800px] h-full bg-white shadow-2xl overflow-y-auto p-6 ">
                            <div className="flex items-center justify-between mb-6">
                                <h1 className="text-2xl font-semibold">
                                    {editEmployee ? "Edit Employee" : "Create Employee"}
                                </h1>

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
                                <div className="grid grid-cols-2 gap-3">

                                    <div className="bg-white border border-slate-300 rounded-xl p-5 mb-5 col-span-2 shadow-sm">
                                        <h3 className="flex items-center gap-2 text-lg font-semibold border-b pb-3 mb-4">
                                            <FaUser size={16} />
                                            Personal Information
                                        </h3>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="col-span-2">
                                                <Controller 
                                                    name="avatar"
                                                    control={control}
                                                    render={({field}) => (
                                                        <div className="flex flex-col gap-1">
                                                            <label className="font-medium text-sm">Avatar:</label>
                                                            <Input
                                                                type="text"
                                                                placeholder="Paste Avatar URL"
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </div>
                                                    )}
                                                />

                                                {errors.avatar && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.avatar.message}
                                                    </p>
                                                )}
                                            </div>
                                            
                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="name"
                                                    control={control}
                                                    rules={{required:"name is required"}}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">Name:</label>
                                                            <Input
                                                                type="text"
                                                                placeholder="Enter Name"
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.name && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.name.message}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="email"
                                                    control={control}
                                                    rules={{required:"email is required"}}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">Email:</label>
                                                            <Input
                                                                type="email"
                                                                placeholder="Enter Email"
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.email && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.email.message}
                                                    </p>
                                                )}
                                            </div>

                                            {/* <div className="col-span-1">
                                                <div className="grid grid-cols-2 gap-3"> */}
                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="dob"
                                                    control={control}
                                                    rules={{required:"DOB is required"}}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">BirthDate:</label>
                                                            <DatePicker
                                                                placeholder="Enter DOB"
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.value)}
                                                            />
                                                        </>
                                                    )}  
                                                />

                                                {errors.dob && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.dob.message}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-1">
                                                <label className="font-medium text-sm">Age:</label>
                                                <Input
                                                    placeholder="Age(Select BirthDate)"
                                                    value={
                                                        dob
                                                        ? calculateAge(dob).toString()
                                                        : ""
                                                    }
                                                    disabled
                                                />
                                            </div>
                                                    
                                                {/* </div>
                                            </div> */}

                                            <div className="flex flex-col gap-1">
                                                <Controller
                                                    name="gender"
                                                    control={control}
                                                    rules={{required:"Select Your Gender"}}
                                                    render={({field})=>(
                                                        <>
                                                            <label className="font-medium text-sm">Gender:</label>
                                                            <DropDownList
                                                                data={genderOptions}
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.gender && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.gender.message}
                                                    </p>
                                                )}
                                            </div>
                                            
                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="country"
                                                    control={control}
                                                    rules={{required:"Country name is required"}}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">Country:</label>
                                                            <Input
                                                                type="text"
                                                                placeholder="Enter Country name"
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.country && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.country.message}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-white border border-slate-300 rounded-xl p-5 mb-5 col-span-2 shadow-sm">
                                        <h3 className="flex items-center gap-2 text-lg font-semibold border-b pb-3 mb-4">
                                            <BiBriefcase size={18} />
                                            Job Details
                                        </h3>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="flex flex-col gap-1">
                                                <Controller
                                                    name="department"
                                                    control={control}
                                                    rules={{required:"Please Mention Department"}}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">
                                                                Department:
                                                            </label>

                                                            <DropDownList
                                                                data={departmentOption}
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.department && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.department.message}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="role"
                                                    control={control}
                                                    rules={{required:"role is required"}}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">Designation:</label>
                                                            <Input
                                                                type="text"
                                                                placeholder="Enter your Role"
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.role && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.role.message}
                                                    </p>
                                                )}
                                            </div>

                                            {/* <Controller 
                                                name="joinDate"
                                                control={control}
                                                rules={{required:"JoinDate is required"}}
                                                render={({field}) => (
                                                    <DatePicker
                                                        placeholder="Enter JoinDate"
                                                        value={field.value}
                                                        onChange={(e) => field.onChange(e.target.value)}
                                                    />
                                                )}
                                            /> */}

                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="joinDate"
                                                    control={control}
                                                    rules={{
                                                        required:"JoinDate is required",
                                                        pattern: {
                                                            value: /^\d{4}\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/,
                                                            message:"Enter as given Format:[year/month/date]"
                                                        }
                                                    }}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">JoinDate:</label>
                                                            <Input
                                                                placeholder="Enter JoinDate: [YYYY/MM/DD]"
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.joinDate && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.joinDate.message}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-1">
                                                <Controller
                                                    name="status"
                                                    control={control}
                                                    rules={{required:"Define Status"}}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">
                                                                Status:
                                                            </label>
                                                            
                                                            <DropDownList
                                                                data={statusOptions}
                                                                value={field.value}
                                                                onChange={(e) => field.onChange(e.value)}
                                                            />
                                                        </>
                                                    )}  
                                                />

                                                {errors.status && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.status.message}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-white border border-slate-300 rounded-xl p-5 mb-5 col-span-2 shadow-sm">
                                        <h3 className="flex items-center gap-2 text-lg font-semibold border-b pb-3 mb-4">   
                                            <FaChartBar size={18} />     
                                            Performance & Compensation
                                        </h3>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="salary"
                                                    control={control}
                                                    rules={{
                                                        required:"Salary is required",
                                                        pattern: {
                                                            value: /^(?:[1-9]\d{0,2}(?:,\d{2})*(?:,\d{3})?|[1-9]\d*)$/,
                                                            message: "Only numbers allowed"
                                                        }
                                                    }}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">Salary:</label>
                                                            <Input
                                                                type="text"
                                                                placeholder="Enter Salary"
                                                                value={field.value === 0 ? "" : field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.salary && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.salary.message}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-1">
                                                <Controller 
                                                    name="performance"
                                                    control={control}
                                                    rules={{
                                                        pattern: {
                                                            value: /^\d+$/,
                                                            message:"Only number allowed"
                                                        },
                                                        min: {
                                                            value: 1,
                                                            message: "Minimum 1"
                                                        },
                                                        max: {
                                                            value: 100,
                                                            message: "Maximum 100"
                                                        }
                                                    }}
                                                    render={({field}) => (
                                                        <>
                                                            <label className="font-medium text-sm">Performance:</label>
                                                            <Input
                                                                type="text"
                                                                placeholder="Enter Performance(1-100)"
                                                                value={field.value === 0 ? "" : field.value}
                                                                onChange={(e) => field.onChange(e.target.value)}
                                                            />
                                                        </>
                                                    )}
                                                />

                                                {errors.performance && (
                                                    <p className="text-red-500 text-sm mt-1">
                                                        {errors.performance.message}
                                                    </p>
                                                )}
                                            </div>  
                                        </div>
                                    </div>          
                                   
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
                )}
        </div>
    )
}