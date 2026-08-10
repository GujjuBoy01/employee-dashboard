import { FaAnglesRight } from "react-icons/fa6";
import { getRecentActivityLogs } from "../../services/activityLogService";
import { getActivityIcon } from "../../utils/activityIcons";
import { formatTimeAgo } from "../../utils/formatTimeAgo";
import { useNavigate } from "react-router";

export default function RecentActivityCard(){

    const navigate = useNavigate();
    const logs = getRecentActivityLogs();

    return(
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

            <div className="flex justify-between mb-4">
                <h3 className="text-lg font-semibold">
                    Recent Activity
                </h3>

                <button
                    className="flex items-center gap-1 text-blue-600 font-medium hover:text-blue-800"
                    onClick={() => navigate("/activity-logs")}
                >
                    See All<FaAnglesRight />
                </button>
            </div>
            
            
            <div className="space-y-3">

                {logs.length === 0 ? (
                    <p className="text-slate-500 text-sm">
                        No activity yet
                    </p>
                ) : (
                    logs.map(log => (
                        <div
                            key={log.id}
                            className="flex justify-between items-start border border-b border-slate-100 pb-2"
                        >
                            <div>
                                <p className="flex gap-1 font-medium text-sm">
                                    <div className="mt-0.5">
                                        {getActivityIcon(log.action)}{" "}
                                    </div> 
                                    {log.action}
                                </p>

                                <p className="text-slate-500 text-sm">
                                    {log.target}
                                </p>
                            </div>

                            <span className="text-xs text-slate-400">
                                {formatTimeAgo(log.timestamp)}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}