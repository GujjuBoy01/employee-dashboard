import { Button } from "@progress/kendo-react-buttons";
import { Chart, ChartCategoryAxis, ChartCategoryAxisItem, ChartSeries, ChartSeriesItem, ChartTitle, ChartTooltip } from "@progress/kendo-react-charts";
import { DropDownList } from "@progress/kendo-react-dropdowns";
import { Slider } from "@progress/kendo-react-inputs";
import type { CSSProperties } from "react";

type EmployeeChartProps = {
    chartType: any;
    setChartType: any;
    setSearch: any;
    setCategoryFilter: any;
    setAgeRange: any;
    ageRange: any;
    categoryData: any;
    clearBtn: CSSProperties;
};

export default function EmployeeChart(
    {
        chartType,
        setChartType,
        setSearch,
        setCategoryFilter,
        setAgeRange,
        ageRange,
        categoryData,
        clearBtn,
    }:EmployeeChartProps){
    return(
        <div className="chart-card border border-slate-200 shadow-sm">
            <div className="top-controls">
                <DropDownList
                    data={["column","pie","donut"]}
                    value={chartType}
                    onChange={(e) => setChartType(e.value)}
                    style={{ color:"white",width : "200px", background:"#2196F3"}}
                />

                <Button
                    style={clearBtn}
                    onClick={() => {
                        setSearch("");
                        setCategoryFilter([]);
                        setAgeRange([0,100]);
                    }}
                >
                    Reset Filters
                </Button>
            </div>
            
            <div className="filter-card">
                <div className="filter-header">
                    <span>🎯 Age Range</span>
                    <span className="range-value">
                        {Math.round(ageRange[0])} - {Math.round(ageRange[1])}
                    </span>
                </div>

                    <Slider 
                    min={0}
                    max={100}
                    value={ageRange[1]}
                    onChange={(e) => {
                        setAgeRange([0, Math.round(e.value)]);
                    }}
                />

                {/* <RangeSlider
                    min={0}
                    max={100}
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.value)}
                /> */}
            </div>
            
            <Chart 
                style={{height : 250}} 
                transitions={true}
                onSeriesClick={(e) => {
                    const clicked = e.category;

                    setCategoryFilter((prev:any) => {
                        if(prev.includes(clicked)){
                            return prev.filter((c:any) => c !== clicked);   //Remove
                        }else{ 
                            return[...prev,clicked];   //ADD
                        }
                    });
                    // const category = e.category || e.point.category ;
                    // setSelectedcategory(prev =>
                    //     prev === category ? "" : category
                    // );
                    //     setDataState(prev => ({
                    //     ...prev,
                    //     skip:0,
                    //     filter: undefined
                    // }));
                }}
            >

                <ChartTooltip visible={true} />
                <ChartTitle text="Employees By Category" />

                {chartType === "column" &&  (
                    <>
                        <ChartCategoryAxis>
                            <ChartCategoryAxisItem categories={categoryData.map((d:any) => d.category)} />
                        </ChartCategoryAxis>

                        <ChartSeries>
                            <ChartSeriesItem
                                type="column"
                                data={categoryData}
                                labels={{visible:true}}
                                field="count"
                                categoryField="category"
                                colorField="color"
                                // animation={{ duration: 500 }}
                            //     onClick={(e:any) => {
                            //         const category = e.category || e.point.category ;
                            //         setSelectedcategory(prev =>
                            //             prev === category ? "" : category
                            //         );
                            //          setDataState(prev => ({
                            //             ...prev,
                            //             skip:0,
                            //             filter: undefined
                            //         }));
                            //     }}
                            />
                        </ChartSeries>
                    </>
                )}
                {(chartType === "pie" || chartType === "donut") && (
                    <ChartSeries>
                        <ChartSeriesItem
                            type={chartType}
                            data={categoryData}
                            field="count"
                            categoryField="category"
                            colorField="color"
                            labels={{visible:true}}
                            // onClick={(e:any) => {
                            //     const category = e.category || e.point.category ;;
                            //     setSelectedcategory(prev =>
                            //         prev === category ? "" : category
                            //     );
                            //     setDataState(prev => ({
                            //         ...prev,
                            //         skip:0,
                            //         filter: undefined
                            //     }));
                            // }}
                        />
                    </ChartSeries>
                )}               
            </Chart>
        </div>
    )
}



    // <div className="grid grid-cols-2 gap-4">
    //     <div className="bg-white rounded-xl p-4 shadow">
    //         <div className="">
    //             Chart 1
    //         </div>

    //         <div>
    //             Chart 2
    //         </div>
    //     </div>
    // </div>  