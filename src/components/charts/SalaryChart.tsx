import { Chart, ChartCategoryAxis, ChartCategoryAxisItem, ChartSeries, ChartSeriesItem, ChartTitle, ChartTooltip, ChartValueAxis, ChartValueAxisItem, ChartXAxis } from "@progress/kendo-react-charts";
import CustomChartTooltip from "./CustomChartTooltip";

type SalaryChartProps = {
    SalaryData: any[];
}

export default function SalaryChart({SalaryData}:SalaryChartProps){

    const getSalaryRange = (category:string) => {
        switch(category){
            case "Low":
                return "< ₹30,000";
            case "Medium":
                return "₹30,000 - ₹70,000";
            case "High":
                return "> ₹70,000";
            default:
                return "";
        }
    };

    return(
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
            <Chart style={{height:250}}>
                <ChartTitle text="Salary Distribution" />

                <ChartCategoryAxis>
                    <ChartCategoryAxisItem
                        categories={SalaryData.map(x => x.category)}
                        title={{text: "Salary Range"}}
                    />
                </ChartCategoryAxis>

                <ChartValueAxis>
                    <ChartValueAxisItem
                        title={{ text: "Employees"}}
                    />
                </ChartValueAxis>

                <ChartTooltip
                    visible={true}
                    render={(props:any) => (
                        <CustomChartTooltip
                            category={props.point.category}
                            value={props.point.value}
                            extra={getSalaryRange(props.point.category)}
                        />
                    )}  
                />

                <ChartSeries>
                    <ChartSeriesItem
                        type="column"
                        data={SalaryData}
                        field="count"
                        categoryField="category"
                        labels={{visible: true}}
                    />
                </ChartSeries>
            </Chart>
        </div>
    )
}