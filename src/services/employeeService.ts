import { employees } from "../data/employees"
import type { Employee, RawEmployee, } from "../types/employee";

const STORAGE_KEY = "employees";

const normalizeEmployees = (employeesData: RawEmployee[]): Employee[] => {
    return employeesData.map((employee) => ({
        ...employee,
        dob: employee.dob
            ? new Date(employee.dob)
            : null,
    }));
};

export const getEmployees = (): Employee[] => {

    const storedEmployees = localStorage.getItem(STORAGE_KEY);

    if(storedEmployees){

        const parsedEmployees: RawEmployee[] = JSON.parse(storedEmployees);

        return parsedEmployees.map((employee) => ({
                ...employee,
                dob: employee.dob
                    ? new Date(employee.dob)
                    : null,
            })
        );
    }
    
    const normalizedEmployees = normalizeEmployees(employees);
        
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedEmployees));

    return normalizedEmployees;
}

export const saveEmployees = (employessData: Employee[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employessData));
}