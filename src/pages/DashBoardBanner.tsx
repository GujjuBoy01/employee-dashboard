import moment from "moment";

export default function DashBoardBanner(){
    
    const currentHour = new Date().getHours();

    const greeting =
        currentHour < 12
        ? "Good Morning"
        : currentHour < 17
            ? "Good Afternoon"
            : "Good Evening";

    return(
        // {/* Welcome Banner */}
            <div
                className="rounded-3xl p-10 text-white relative overflow-hidden shadow-xl mb-8"
                style={{
                    background: "linear-gradient(135deg, #4338ca 0%, #312e81 100%)",
                }}
            >
                <div
                    style={{
                    position: "absolute",
                    top: -40,
                    right: -40,
                    width: 250,
                    height: 250,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    filter: "blur(40px)",
                    }}
                />
                <div
                    style={{
                    position: "absolute",
                    bottom: -60,
                    left: 80,
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.08)",
                    filter: "blur(20px)",
                    }}
                />

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                    <p className="text-4xl font-bold mb-2 tracking-tight">
                        {greeting}, "Admin"
                    </p>
                    <h1 className="text-red-100 text-xl font-medium mb-3 opacity-90">
                        Welcome back to Employee Dashboard
                    </h1>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-inner">
                    <p className="text-red-100 text-sm font-medium mb-1">
                        Today's Date
                    </p>
                    <p className="text-2xl font-bold">
                        {moment().format("MMMM Do, YYYY")}
                    </p>
                    </div>
                </div>
            </div>
    )
}