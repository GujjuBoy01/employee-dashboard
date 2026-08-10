import { Chart, ChartCategoryAxis, ChartCategoryAxisItem, ChartSeries, ChartSeriesItem, ChartTitle, ChartTooltip, ChartValueAxis, ChartValueAxisItem } from "@progress/kendo-react-charts";
import CustomChartTooltip from "./CustomChartTooltip";

type PerformanceProps = {
    performanceData: any[];
}

export default function PerformanceChart({performanceData}:PerformanceProps){

    const getPerformanceRange = (category:string) => {
        switch(category) {
            case "Poor":
                return "0 - 50";
            case "Average":
                return "51 - 70";
            case "Good":
                return "71 - 85";
            case "Excellent":
                return "86 - 100";
            default:
                return "";
        }
    };  
    
    return(
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
            <Chart style={{height:250}}>
                <ChartTitle text="Performance Distribution"/>

                <ChartTooltip visible />

                <ChartCategoryAxis>
                    <ChartCategoryAxisItem
                        categories={performanceData.map(p => p.category)}
                    />
                </ChartCategoryAxis>

                <ChartValueAxis>
                    <ChartValueAxisItem
                        title={{text:"Employees"}}
                    />
                </ChartValueAxis>

                <ChartTooltip
                    visible={true}
                    render={(props:any) => (
                        <CustomChartTooltip
                            category={props.point.category}
                            value={props.point.value}
                            extra={getPerformanceRange(props.point.category)}
                        />
                    )}  
                />

                <ChartSeries>
                    <ChartSeriesItem 
                        type="column"
                        data={performanceData}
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