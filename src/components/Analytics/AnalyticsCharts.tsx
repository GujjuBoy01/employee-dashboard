import DepartmentChart from "../charts/DepartmentChart";
import EmployeeChart from "../charts/EmployeeAgeCatgoryChart";
import GenderChart from "../charts/GenderChart";
import PerformanceChart from "../charts/PerformanceChart";
import SalaryChart from "../charts/SalaryChart";
import StatusChart from "../charts/StatusChart";


type AnalyticsChartsProps = {
    chartType: string;
    setChartType: React.Dispatch<React.SetStateAction<string>>;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    setCategoryFilter: React.Dispatch<React.SetStateAction<string[]>>;
    setAgeRange: React.Dispatch<React.SetStateAction<[number, number]>>;
    ageRange: [number, number];
    categoryData: any[];
    clearBtn: React.CSSProperties;

    genderData: {
        gender: string;
        count: number;
        color: string;
    }[];

    departmentData: {
        category: string;
        count: number;
        color: any;
    }[];
    
    statusData: any[];

    SalaryData: any[];

    performanceData: any[];
    handleDepartmentClick: any;
    selectedDepartment: any;
};


export default function AnalyticsCharts(props:AnalyticsChartsProps){
    return(
        <div className="grid grid-cols-2 gap-4">
            <EmployeeChart 
                chartType={props.chartType}
                setChartType={props.setChartType}
                setSearch={props.setSearch}
                setCategoryFilter={props.setCategoryFilter}
                setAgeRange={props.setAgeRange}
                ageRange={props.ageRange}
                categoryData={props.categoryData}
                clearBtn={props.clearBtn}
            />

            <GenderChart 
                genderData={props.genderData}
            />

            <DepartmentChart 
                departmentData={props.departmentData}
                categoryData={props.categoryData}
                handleDepartmentClick={props.handleDepartmentClick}
                selectedDepartment={props.selectedDepartment}
            />

            <StatusChart
                statusData={props.statusData}
            />

            <SalaryChart
                SalaryData={props.SalaryData}
            />

            <PerformanceChart 
                performanceData={props.performanceData}
            />

        </div>
    );
}