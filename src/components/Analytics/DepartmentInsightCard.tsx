interface InsightCardProps {
    selectedDepartment: any;
    employeeCount: any;
    activeEmployee: any;
    inactiveEmployees: any;
    onleaveEmployees: any;
    topPerformer: any;
    highestSalary: any;
    newestHire: any;
    avgSalary: any;
    avgPerformance: any;
    onViewEmployees: any;
    departmentData: any;
    selectedDepartmentColor: any;
}

export default function DepartmentInsightCard(
    {
        selectedDepartment,
        employeeCount,
        activeEmployee,
        inactiveEmployees,
        onleaveEmployees,
        topPerformer,
        highestSalary,
        newestHire,
        avgPerformance,
        avgSalary,
        onViewEmployees,
        selectedDepartmentColor,
    }:InsightCardProps){
    return(
        <div>
            {
                selectedDepartment && (
                    <div className="bg-white rounded-xl border border-slate-200 p-5 mt-4" >
                        <h3 className="text-lg font-semibold mb-4">
                            Department Insights
                        </h3>

                        <div className="flex items-center gap-2 mb-2">
                            <span
                                className="w-2 h-2 rounded-full"
                                style={{backgroundColor: selectedDepartmentColor}}
                            />

                            <h3 className="text-lg font-semibold"
                                style={{color: selectedDepartmentColor}}
                            >
                                {selectedDepartment}
                            </h3>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="col-span-3">
                                👥 Employees:
                                <strong>{employeeCount}</strong>
                            </div>

                            <div>
                                ✅ Active:
                                <strong>{activeEmployee}</strong>
                            </div>

                            {inactiveEmployees > 0 && (
                                <div>
                                    ❌ Inactive:
                                    <strong>{inactiveEmployees}</strong>
                                </div>
                            )}
                            
                            {onleaveEmployees > 0 && (
                                <div>
                                    🏖️ On Leave:
                                    <strong>{onleaveEmployees}</strong>
                                </div>
                            )}
                            
                            <div className="col-span-3 grid grid-cols-3">
                                <div>
                                    🏆 Top Performer:
                                    <strong>
                                        {""}
                                        {topPerformer?.name}
                                    </strong>
                                </div>

                                <div>
                                    💰 Highest Salary:
                                    {""}
                                    <strong>
                                        {highestSalary?.name}
                                    </strong>
                                </div>

                                <div>
                                    🆕 Newest Hire:
                                    <strong>
                                        {""}
                                        {newestHire?.name}
                                    </strong>
                                </div>
                            </div>

                            <div>
                                💰 Avg Salary:
                                <strong>
                                    ₹{(avgSalary).toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div>
                                📈 Avg Performance:
                                <strong>
                                    {avgPerformance}%
                                </strong>
                            </div>
                        </div>
                        <button 
                            onClick={() => onViewEmployees?.(selectedDepartment)}
                            className="mt-5 px-4 py-2 inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                            View Employees
                        </button>
                    </div>
                )
            }
        </div>
       
    )
}