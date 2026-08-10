import * as XLSX from "xlsx";

export const exportToCSV = (data:any[], fileName:string) => {
   
    if(!data.length) return;

    const headers = Object.keys(data[0]);

    const csvRows = [
        headers.join(","),
        ...data.map(row => 
            headers.map(
                header => row[header]
            ).join(",")
        ),
    ];

    const csvContent =
        csvRows.join("\n");

    const blob = new Blob(
        [csvContent],
        {type: "text/csv"}
    );

    const url = 
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;
    link.download = `${fileName}.csv`;

    link.click();

    URL.revokeObjectURL(url);
}


export const exportToExcel = (data:any[], fileName:string) => {
    
    if(!data.length) return;

    const worksheet = XLSX.utils.json_to_sheet(data);
    
    worksheet["!cols"] = [
        {wch: 17},
        {wch: 22},
        {wch: 12},
        {wch: 5},
        {wch: 10},
        {wch: 8},
        {wch: 18},
        {wch: 30},
        {wch: 8},
        {wch: 8},
        {wch: 7},
        {wch: 8},
        {wch: 11},
    ]

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Sheet1"
    );

    XLSX.writeFile(
        workbook,
        `${fileName}.xlsx`
    );
}