import type { ActivityLog } from "../types/activityLog";

const STORAGE_KEY = "activityLogs";

export const getActivityLogs = (): ActivityLog[] => {
    const logs = localStorage.getItem(STORAGE_KEY);

    return logs ? JSON.parse(logs) : [];
};

export const getRecentActivityLogs = (limit = 5): ActivityLog[] => {
    return getActivityLogs().slice(0,limit);
}

export const addActivityLog = (action: string, target: string) => {
    const logs = getActivityLogs();

    const newLog: ActivityLog = {
        id: crypto.randomUUID(),
        action,
        target,
        timestamp: new Date().toISOString(),
    };

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([newLog, ...logs])
    );
};
