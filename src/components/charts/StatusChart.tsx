import { Chart, ChartSeries, ChartSeriesItem, ChartTitle, ChartTooltip } from "@progress/kendo-react-charts";

type StatusProps = {
    statusData: any[];
}

export default function StatusChart({statusData}:StatusProps){
    return(
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200">
            <Chart style={{height:250}}>
                <ChartTitle text="Employee Status" />

                <ChartTooltip visible />

                <ChartSeries>
                    <ChartSeriesItem
                        type="donut"
                        data={statusData}
                        field="count"
                        categoryField="category"
                        colorField="color"
                        labels={{
                            visible: true,
                            content: (e) =>
                                `${e.category}:${e.value}`
                        }}
                    />
                </ChartSeries>
            </Chart>
        </div>
    );
}