
interface Props{
    status: string;
}

export default function StatusBadge({status}:Props){
    return(
        <span
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "80px",
                padding: "4px 10px",
                borderRadius: "10px",
                background:
                    status === "Active"
                    ? "#b9f0cc"
                    : status === "On Leave"
                        ? "#fceca9"
                        : "#fac5c5",
                color:
                    status === "Active"
                    ? "#15803d"
                    : status === "On Leave"
                        ? "#b45309"
                        : "#b91c1c",
                fontWeight: 600,
                fontSize:"12px",
            }}
        >
            {status}
        </span>
)
}