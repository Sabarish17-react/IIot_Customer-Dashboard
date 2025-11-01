import Grid from "@mui/material/Grid";
import { useContext, useEffect } from "react";
import { jsPDF } from "jspdf";
import SchwingLogo from "./../../Images/Schwing_Stetter_Logo.png";
import dayjs from "dayjs";
import Context from "../../Container/MonthContext";
import "jspdf-autotable";

const tableHeadings = [
  { key: "b_no", label: "Batch No." },
  { key: "b_Date", label: "Batch Date" },
  { key: "cust_id", label: "Customer ID" },
  { key: "recp_id", label: "Recipe Name" },
  { key: "recp_name", label: "Recipe ID" },
  { key: "qty", label: "Qty Prod" },
];

const PDFGenerator = ({ reportData, from, to, plantName }) => {
  const { setPdfUrlCh } = useContext(Context);

  const getImageFromLocalStorage = () => {
    const storedImage = localStorage.getItem("storedImage");
    if (storedImage) {
      return storedImage; // Return the stored image URL or base64 string
    } else {
      console.log("No image found in local storage.");
      return null; // Return null if no image is found
    }
  };

  async function handleGeneratePDF() {
    const doc = new jsPDF();

    const leftLogoUrl = SchwingLogo; // Left logo image
    const rightLogoUrl = getImageFromLocalStorage();
    const leftLogoX = 5;
    const rightLogoX = doc.internal.pageSize.width - 55; // Adjust the width to the size of your logo
    const logoX = 10;
    const logoY = 3;

    const logoWidth = 50;
    const logoHeight = 15;
    const logoWidthY = 25;
    const logoHeightY = 25;

    // Define title and text sections
    const title = "Production Report";
    const titleFontSize = 18;
    const titleY = 22; // 15mm from top

    const textFontSize = 12;
    const textX = 10; // Adjust the x position as needed
    const lineHeight = 4; // Adjust the line height as needed

    const extraSpaceTextTable = 5;

    const PlantNameText = `Plant Name :  ${reportData.plant_type} / ${reportData.plant_sl}`;
    const OrderNumberText = `Order ID               :  ${reportData.order_name}`;
    const FromText = `From Date   :  ${dayjs(from).format("DD-MM-YYYY")}`;
    const CustomerName = `Customer Name  :  ${reportData.cust_name}`;
    const ToText = `To Date       :  ${dayjs(to).format("DD-MM-YYYY")}`;
    const SiteNameText = `Site Name           :  ${reportData.site_name}`;

    // Generate table headers
    const headers = tableHeadings.map((heading) => heading.label);
    const data = reportData.data || []; // Extract the data array from reportData

    let totalQty = 0; // Initialize total quantity for each page

    let startY = 0; // Initial startY position

    for (let i = 0; i < data.length; i += 20) {
      if (i !== 0) {
        doc.addPage();
      }

      // Add logos and title on each page
      doc.addImage(leftLogoUrl, "PNG", leftLogoX, logoX, logoWidth, logoHeight);

      // Add right logo if it exists
      if (rightLogoUrl) {
        doc.addImage(
          rightLogoUrl,
          "PNG",
          rightLogoX,
          logoY,
          logoWidthY,
          logoHeightY
        );
      }

      // Set font to serif (times)
      doc.setFont("times", "normal");

      doc.setFontSize(titleFontSize);
      doc.setTextColor("#000000");
      doc.text(doc.internal.pageSize.width / 2, titleY, title, {
        align: "center",
      });

      // Add text sections on each page
      let textY = titleY + lineHeight * 3;
      doc.setFontSize(textFontSize);
      doc.text(PlantNameText, textX, textY, { lineHeight: lineHeight });
      const spaceBetweenPlantNameAndOrderNumber = 110;
      const orderNumberTextY = textX + spaceBetweenPlantNameAndOrderNumber;
      doc.text(OrderNumberText, orderNumberTextY, textY, {
        lineHeight: lineHeight,
      });
      textY += lineHeight * 2;
      doc.text(FromText, textX, textY, { lineHeight: lineHeight });
      const spaceBetweenFromAndCustomer = 110;
      const CustomerX = textX + spaceBetweenFromAndCustomer;
      doc.text(CustomerName, CustomerX, textY, { lineHeight: lineHeight });
      textY += lineHeight * 2;
      doc.text(ToText, textX, textY, { lineHeight: lineHeight });
      const spaceBetweenToAndSiteName = 110;
      const siteX = textX + spaceBetweenToAndSiteName;
      doc.text(SiteNameText, siteX, textY, { lineHeight: lineHeight });

      // Add horizontal line below the content
      const lineY = textY + lineHeight * 2; // Adjust as needed
      doc.line(5, lineY, doc.internal.pageSize.width - 5, lineY);

      startY = lineY + extraSpaceTextTable + 5; // Adjust startY position

      const pageData = data.slice(i, i + 20); // Get 20 rows for the current page
      const tableData = pageData.map((row) =>
        tableHeadings.map((column) => row[column.key])
      );

      // Calculate total quantity for the current page
      totalQty = pageData.reduce(
        (acc, row) => acc + parseFloat(row.qty) || 0,
        0
      );

      // Add total quantity row to the table data
      tableData.push([
        "",
        "",
        "",
        "",
        "Total Qty:",
        {
          content: `${totalQty.toFixed(2)}`,
          styles: { textColor: [255, 0, 0] },
        },
      ]);

      const columnStyles = {
        0: { cellWidth: 25, halign: "center" }, // Center align Batch No.
        1: { cellWidth: 25 },
        2: { cellWidth: 40 },
        3: { cellWidth: 40 },
        4: { cellWidth: 40 },
        5: { cellWidth: 30, halign: "right" }, // Right align Qty Prod
      };

      // Generate table for the current page
      doc.autoTable({
        head: [headers],
        body: tableData,
        startY,
        styles: {
          fontSize: 12,
          fontStyle: "normal",
          font: "times", // Set font to serif (times) for the table
          lineWidth: 0.1, // Set border width
          lineColor: [230, 230, 230], // Set border color to black
        },
        headStyles: {
          fillColor: [0, 119, 179],
          textColor: [255, 255, 255],
        },
        columnStyles,
        tableWidth: "auto", // Increase table width
        margin: { left: 5, right: 5 }, // Adjust margins as needed
      });
    }

    // Save the PDF
    setPdfUrlCh(doc.output("bloburl"));
  }

  useEffect(() => {
    handleGeneratePDF();
  }, []);

  return (
    <Grid container spacing={2} alignItems="center">
      {/* Your other components */}
    </Grid>
  );
};

export default PDFGenerator;
