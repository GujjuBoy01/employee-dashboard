import { employees } from "../data/employees"
import type { Employee } from "../types/employee";

const STORAGE_KEY = "employees";

export const getEmployees = (): Employee[] => {

    const storedEmployees = localStorage.getItem(STORAGE_KEY);

    if(storedEmployees){

        const parsedEmployees = 
            JSON.parse(storedEmployees);

        return parsedEmployees.map(
            (employee: Employee) => ({
                ...employee,
                dob: employee.dob
                    ? new Date(employee.dob)
                    : null,
            })
        );
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));

    return employees;
}

export const saveEmployees = (employessData: Employee[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employessData));
}