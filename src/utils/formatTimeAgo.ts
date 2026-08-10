
export const formatTimeAgo = (timestamp: string) => {

    const diff = Date.now() - new Date(timestamp).getTime();

    const minutes = Math.floor(
        diff / (1000 * 60)
    );

    if(minutes < 1) return "Just now";

    if(minutes < 60) 
        return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);

    if(hours < 24) 
        return `${hours} hr ago`;

    const days = Math.floor(hours / 24);

    return `${days} day ago`
}