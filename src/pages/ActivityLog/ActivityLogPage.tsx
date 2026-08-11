import { useEffect, useState } from "react"
import type { ActivityLog } from "../../types/activityLog";
import { getActivityLogs } from "../../services/activityLogService";
import { Grid, GridColumn } from "@progress/kendo-react-grid";
import { formatDateTime } from "../../utils/formatDate&Time";
import { formatTimeAgo } from "../../utils/formatTimeAgo";
import { getActivityIcon } from "../../utils/activityIcons";
// import { FaFileExport } from "react-icons/fa";
// import { exportToCSV } from "../../services/exportService";
import ExportButton from "../../components/common/ExportButton";

export default function ActivityLogsPage(){

    const [logs,setLogs] = useState<ActivityLog[]>([]);
    const [search,setSearch] = useState("");
    const [actionFilter,setActionFilter] = useState("All Actions");

    useEffect(() => {
        setLogs(getActivityLogs());
    },[]);

    const filteredLogs = logs.filter(log => {

        const matchSearch = 
            log.action 
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            log.target
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchAction = 
            actionFilter === "All Actions" ||
            log.action === actionFilter;

        return matchSearch && matchAction;
    });

    // const exportLogs = 
    //     filteredLogs.map(log => ({
    //         Action: log.action,
    //         Target: log.target,
    //         Timestamp: log.timestamp,
    //     }));

    return(
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">
                Activity Logs
                <span className="text-slate-500 ml-2 text-xl">
                    ({filteredLogs.length})
                </span>
            </h1>

            <div className="bg-white rounded-xl p-4 shadow-lg">
                <div className="flex justify-between mb-4">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Search Activity..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border rounded-lg px-4 py-1 w-80 max-w-sm"
                        />

                        <select
                            value={actionFilter}
                            onChange={(e) => 
                                setActionFilter(e.target.value)
                            }
                            className="border border-gray-700 rounded-lg px-1"
                        >
                            <option>All Actions</option>
                            <option>User Logged In</option>
                            <option>User Registered</option>
                            <option>Employee Added</option>
                            <option>Employee Updated</option>
                            <option>Employee Deleted</option>
                        </select>
                    </div>
                    
                    <div>
                        <ExportButton
                            data={filteredLogs}
                            fileName="Activity-logs"
                        />
                        {/* <button 
                            className="flex items-center px-2 py-1 rounded-md bg-emerald-600 text-white hover:bg-green-800 gap-2"
                            onClick={() => 
                                exportToCSV(
                                    filteredLogs,
                                    "activity-Logs"
                                )
                            }
                        >
                            Export CSV <FaFileExport/>
                        </button> */}
                    </div>
                    
                </div>
                

                <Grid data={filteredLogs}>

                    <GridColumn
                        field="action"
                        title="Action"
                        cells={{data:(props) => (
                            <td className="flex gap-1">
                                <div className="mt-1">
                                    {getActivityIcon(
                                        props.dataItem.action
                                    )}{" "}
                                </div>
                                {props.dataItem.action}
                            </td>
                        )}}
                    />

                    <GridColumn
                        field="target"
                        title="Target"
                    />

                    <GridColumn
                        field="timestamp"
                        title="Timestamp"
                        cells={{data:(props) => (
                            <td>
                                <div className="flex gap-3">
                                    {formatDateTime(
                                        props.dataItem.timestamp
                                    )}
                                    <span className="text-indigo-700">({formatTimeAgo(
                                        props.dataItem.timestamp
                                    )})</span>
                                </div>
                            </td>
                        )}}
                    />
                </Grid>
            </div>

        </div>
    )
}