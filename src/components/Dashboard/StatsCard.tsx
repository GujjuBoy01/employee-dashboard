import type React from "react";

type StateCardProps = {
    title: string;
    value: string | number | undefined;
    subtitle?: string | number;
    icon?: React.ReactNode;
};

export default function StatsCard(
    {
        title,
        value,
        subtitle,
        icon,
    }:StateCardProps){
    
    return(
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:-traslate-y-1 hover:shadow-lg transition-all duration-300 ">
            <div className="flex justify-between items-start">
                <p className="text-sm text-slate-500">
                    {title}
                </p>    

                {icon && (
                    <div className="text-xl text-slate-400">
                        {icon}
                    </div>
                )}
             </div>

            <h2 className="md:text-2xl lg:text-3xl font-bold mt-2">
                {value}
            </h2>

            {subtitle && (
                <p className="text-sm text-slate-400 mt-2">
                    {subtitle}
                </p>
            )}
        
        </div>
    )
}