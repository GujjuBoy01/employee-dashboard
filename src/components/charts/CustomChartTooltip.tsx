type CustomeTooltipProps = {
    category: string;
    value: number;
    extra?: string;
}

export default function CustomChartTooltip({category,value,extra}:CustomeTooltipProps){
    return(
        <div className="p-2">
            <div className="font-semibold">
                {category}
            </div>

            <div>
                Range: {extra}
            </div>

            <div>
                Employees: {value}
            </div>
        </div>
    );
}