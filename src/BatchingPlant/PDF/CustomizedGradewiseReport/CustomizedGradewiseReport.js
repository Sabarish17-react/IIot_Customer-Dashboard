import Grid from "@mui/material/Grid";
import { useContext, useEffect } from "react";
import { jsPDF } from "jspdf";
import SchwingLogo from "./../../Images/Schwing_Stetter_Logo.png";
import dayjs from "dayjs";
import Context from "../../Container/MonthContext";
import "jspdf-autotable";

const tableHeadings = [
  { key: "name", label: "Material" },
  { key: "st", label: "Set Weight" },
  { key: "wt", label: "Actual Weight" },
  { key: "diff_kg", label: "Difference in Kgs" },
  { key: "diff_per", label: "Difference in %" },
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
    const title = "Gradewise report";
    const titleFontSize = 18;
    const titleY = 22; // 15mm from top

    const textFontSize = 12;
    const textX = 10; // Adjust the x position as needed
    const lineHeight = 4; // Adjust the line height as needed

    const extraSpaceTextTable = 5;

    const PlantNameText = `Plant Name :  ${reportData.plant_type} / ${reportData.plant_sl}`;
    const OrderNumberText = `Order ID             :  ${reportData.order_name}`;
    const FromText = `From Date   :  ${dayjs(from).format("DD-MM-YYYY")}`;
    const CustomerName = `Customer Name :  ${reportData.cust_name}`;
    const ToText = `To Date       :  ${dayjs(to).format("DD-MM-YYYY")}`;
    const SiteNameText = `Site Name          :  ${reportData.site_name}`;

    const headers = tableHeadings.map((heading) => heading.label);
    const recipes = reportData.data || []; // Extract the data array from reportData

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

    doc.setFont("times", "normal");
    doc.setFontSize(titleFontSize);
    doc.setTextColor("#000000");
    doc.text(doc.internal.pageSize.width / 2, titleY, title, {
      align: "center",
    });

    // Add text sections on the first page
    let textY = titleY + lineHeight * 3;
    doc.setFontSize(textFontSize);
    doc.text(PlantNameText, textX, textY, { lineHeight: lineHeight });
    const spaceBetweenPlantNameAndOrderNumber = 95;
    const orderNumberTextY = textX + spaceBetweenPlantNameAndOrderNumber;
    doc.text(OrderNumberText, orderNumberTextY, textY, {
      lineHeight: lineHeight,
    });
    textY += lineHeight * 2;
    doc.text(FromText, textX, textY, { lineHeight: lineHeight });
    const spaceBetweenFromAndCustomer = 95;
    const CustomerX = textX + spaceBetweenFromAndCustomer;
    doc.text(CustomerName, CustomerX, textY, { lineHeight: lineHeight });
    textY += lineHeight * 2;
    doc.text(ToText, textX, textY, { lineHeight: lineHeight });
    const spaceBetweenToAndSiteName = 95;
    const siteX = textX + spaceBetweenToAndSiteName;
    doc.text(SiteNameText, siteX, textY, { lineHeight: lineHeight });

    // Add horizontal line below the content
    const lineY = textY + lineHeight * 2; // Adjust as needed
    doc.line(5, lineY, doc.internal.pageSize.width - 5, lineY);

    let startY = lineY + extraSpaceTextTable + 5; // Adjust startY position

    for (const recipe of recipes) {
      const recipeTitle = `Recipe ID: ${recipe.recipeId}`;

      // Add recipe title
      doc.setFontSize(titleFontSize - 4);
      doc.text(recipeTitle, textX, startY, { lineHeight: lineHeight });
      startY += lineHeight * 2; // Adjust startY position

      // Generate table for the current recipe
      const pageData = recipe.data; // Get data for the current recipe
      const tableData = pageData.map((row) =>
        tableHeadings.map((column) => row[column.key])
      );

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
        willDrawCell: (data) => {
          startY = data.cursor.y; // Update startY after the table is drawn
        },
        margin: { top: 10 },
      });

      startY += 30; // Add space after each table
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
