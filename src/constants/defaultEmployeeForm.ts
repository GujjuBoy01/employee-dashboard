import type { EmployeeFormData } from "../types/employee";

export const defaultEmployeeForm: EmployeeFormData = {
    name: "",
    email: "",
    dob: null,
    gender: "Select Gender",

    department: "Engineering/IT",
    role: "",
    status: "Active",

    joinDate: "",
    country: "",

    salary: 0,
    performance: 0,
    
    avatar: "",
}