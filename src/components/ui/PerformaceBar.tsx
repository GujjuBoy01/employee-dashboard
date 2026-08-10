
//Currently we are not using this anywhere...Instead We are using grid-cells/PerformanceCells.tsx

interface Props {
    performance: number;
}

export default function PerformanceBar({performance}:Props){
   
    const color = 
        performance >= 85
            ? "#16a34a"
            : performance >= 60
                ? "#f59e0b"
                : "#dc2626";

    return(
        <div className="flex items-center gap-2 px-2 w-full ">
            <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                    className="h-2 rounded-full transition-all"
                    style={{
                        width: `${performance}%`,
                        backgroundColor: color
                    }}
                />
            </div>

            <span 
                className="font-semibold text-sm min-w-[45px]"
                style={{color}}
            >
                {performance}%
            </span>
        </div>  
    )
}