
export interface Employee{
    id: number;
    name: string;
    email: string;
    dob: Date | null;
    gender: string;

    department: string;
    role: string;
    status: EmployeeStatus;

    joinDate: string;
    country: string;

    salary: number;
    performance: number;
    
    avatar: string;
};

export type EmployeeStatus = 
    | "Active"
    | "InActive"
    | "On Leave";

export type EmployeeFormData = Omit<Employee,"id">;

export type RawEmployee = Omit<Employee, "dob"> & {
    dob: string | null;
};