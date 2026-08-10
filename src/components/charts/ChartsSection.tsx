import DepartmentChart from "./DepartmentChart";
// import EmployeeChart from "./EmployeeAgeCatgoryChart";
// import GenderChart from "./GenderChart";
import PerformanceChart from "./PerformanceChart";
// import SalaryChart from "./SalaryChart";
// import StatusChart from "./StatusChart";

type ChartsSectionProps = {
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
};


export default function ChartsSection(props:ChartsSectionProps){
    return(
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {/* <EmployeeChart 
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
            /> */}

            <DepartmentChart 
                departmentData={props.departmentData}
                categoryData={props.categoryData}
            />

            {/* <StatusChart
                statusData={props.statusData}
            />

            <SalaryChart
                SalaryData={props.SalaryData}
            /> */}

            <PerformanceChart 
                performanceData={props.performanceData}
            />

        </div>
    );
}