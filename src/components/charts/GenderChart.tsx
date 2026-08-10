import { Chart, ChartSeries, ChartSeriesItem, ChartTitle, ChartTooltip } from "@progress/kendo-react-charts";


type GenderChartProps = {
    genderData: {
        gender: string;
        count: number;
        color: string;
    }[];
}

export default function GenderChart({genderData}:GenderChartProps){
    return(
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm h-100">
            <Chart style={{height:"350px"}}>
                <ChartTitle text="Gender Distribution" />

                <ChartTooltip visible={true} />

                <ChartSeries>
                    <ChartSeriesItem
                        type="donut"
                        data={genderData}
                        field="count"
                        categoryField="gender"
                        colorField="color"
                        labels={{
                            visible: true,
                            content: (e) => {
                                const total = genderData.reduce(
                                    (sum,item) => sum + item.count,
                                    0
                                );

                                const percentage = ((e.value / total) * 100).toFixed(1);

                                return `${percentage}%`;
                            }
                            // content:(e) =>
                            //     `${e.category}: ${e.value}`
                        }}
                    />
                </ChartSeries>
            </Chart>
        </div>
    )
}