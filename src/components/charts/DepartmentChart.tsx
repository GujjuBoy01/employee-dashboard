import { Chart, ChartCategoryAxis, ChartCategoryAxisItem, ChartSeries, ChartSeriesItem, ChartTooltip, ChartValueAxis, ChartValueAxisItem } from "@progress/kendo-react-charts";

type DepartmentDistributionProps = {
    departmentData: {
        category: string;
        count: number;
        color: any;
    }[];
    categoryData:any[];
    handleDepartmentClick?: any;
    selectedDepartment?: any;
};
 
export default function DepartmentChart({departmentData,handleDepartmentClick,selectedDepartment}:DepartmentDistributionProps){

    return(
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-lg">
                    Department Distribution
                </h3>

                {selectedDepartment && (
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                        {selectedDepartment}
                    </span>
                )}
            </div>
            <Chart 
                style={{height: 280}}
                onSeriesClick={(e) => handleDepartmentClick(String(e.category))}
                // onSeriesClick={(e) => {
                //     // console.log(e.category);
                //     setSelectedDepart?.(String(e.category));
                // }}
            >
                {/* <ChartTitle text="Department Distribution" /> */}

                <ChartTooltip visible />

                <ChartCategoryAxis>
                    <ChartCategoryAxisItem
                        categories={departmentData.map(
                            d => d.category
                        )}
                    />
                </ChartCategoryAxis>

                <ChartValueAxis>
                    <ChartValueAxisItem
                        title={{text:"Employees"}}
                    />
                </ChartValueAxis>

                <ChartSeries>
                    <ChartSeriesItem
                        type="bar"
                        data={departmentData}
                        field="count"
                        categoryField="category"
                        colorField="color"
                        labels={{visible:true}}
                    />
                </ChartSeries>
             </Chart>
        </div>
    )
}