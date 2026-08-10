import { useEffect, useRef, useState } from "react";
import { FaFileCsv, FaFileExcel, FaFileExport, FaFilePdf } from "react-icons/fa6";
import { exportToCSV, exportToExcel } from "../../services/exportService";

interface ExportButtonProps {
    data: any[];
    fileName: string;
}

export default function ExportButton({data,fileName}:ExportButtonProps){

    const [open,setOpen] = useState(false);

    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if(
                menuRef.current &&
                !menuRef.current.contains(
                    event.target as Node
                )
            ) {
                setOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => 
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
    },[]);

    return(
        <div 
            className="relative" 
            ref={menuRef}
        >   
            <button
                className="flex items-center px-2 py-1 rounded-md bg-emerald-600 text-white hover:bg-green-800 gap-2"
                onClick={() => 
                    setOpen(prev => !prev)
                }
            >
                Export File
                <FaFileExport />
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-50">
                    <button
                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-slate-100"
                        onClick={() => {
                            exportToCSV(
                                data,
                                fileName
                            );
                            setOpen(false);
                        }}
                    >
                        <FaFileCsv />
                        CSV
                    </button>

                    <button
                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-slate-100"
                        onClick={() => {
                            exportToExcel(
                                data,
                                fileName
                            );
                            setOpen(false);
                        }}
                    >
                        <FaFileExcel />
                        Excel
                    </button>

                    <button
                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-slate-100"
                        onClick={() => {

                        }}
                    >
                        <FaFilePdf />
                        PDF
                    </button>
                </div>
            )}

        </div>
    )
}