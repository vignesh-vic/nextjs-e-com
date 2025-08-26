import React from "react";
import jsPDF from "jspdf";
import { FaFileDownload } from "react-icons/fa";




export default function InvoiceCreate({ receiptData }) {
        const downloadPDF = () => {
        const doc = new jsPDF();

        // Website Name
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text("zetBazar.com", 10, 10);

        // Vendor Store Name
        // doc.setFontSize(10);
        // doc.text('Tax Invoice', 85, 18);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);  // Increase font size
        doc.text("Tax Invoice", 85, 18);

        // Reset text color to black
        doc.setTextColor(0, 0, 0);

        // Store Address & Contact
        const address = receiptData.address;
        const formattedAddress = `${address.line1}, ${address.landmark}, ${address.city}, ${address.state} - ${address.pincode}, ${address.country}`;

        doc.setFontSize(10);
        doc.text(`Address: ${formattedAddress}`, 10, 26, { maxWidth: 190 }); // Ensure text wraps
        doc.text(`Tel: ${address.mobile}`, 10, 34);
        doc.line(10, 38, 200, 38);

        // Bill Info
        doc.setFontSize(12);
        doc.text(`Bill No: `, 10, 46);
        doc.text(`Manager: `, 140, 46);
        doc.line(10, 50, 200, 50);

        // Table Header
        doc.setFontSize(10);
        doc.text("Name", 10, 60);
        doc.text("Qty", 140, 60);
        doc.text("Price", 170, 60);
        doc.line(10, 64, 200, 64);

        // Table Content
        let y = 72;
        receiptData.items.forEach((item) => {
            doc.text(item.productName, 10, y);
            doc.text(item.qty.toString(), 140, y);
            doc.text(`${Number(item.userPrice).toFixed(2)}`, 170, y);
            y += 8;
        });

        // Line Separator
        doc.line(10, y, 200, y);
        y += 8;

        // Total Price
        doc.setFontSize(12);
        let total = receiptData.items.reduce((prev, val) => prev + (Number(val.userPrice) * Number(val.qty)), 0);
        doc.text(`Total: ${Number(total).toFixed(2)}`, 160, y);
        y += 8;

        doc.line(10, y, 200, y);
        y += 10;

        // Thank You Note
        doc.setFontSize(14);
        doc.text("THANK YOU!", 85, y);
        y += 8;

        doc.setFontSize(10);
        doc.text("Glad to see you again!", 80, y);

        // Save PDF
        doc.save("vendor-receipt.pdf");
    };


    return (<div>
        {receiptData?.items.some((data) => data?.status === 'Delivered') &&
            (<div className="px-2 hover:text-orange-600 cursor-pointer py-1  rounded-md border border-red-300 flex justify-around items-center">
                <p><FaFileDownload color="red" /></p>
                <button
                    onClick={downloadPDF}
                    className=""
                >
                    Download Invoice
                </button>

            </div>)}

    </div>
    );
}
