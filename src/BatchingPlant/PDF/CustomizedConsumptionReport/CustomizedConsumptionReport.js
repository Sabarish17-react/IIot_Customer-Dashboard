import React, { useContext, useEffect } from "react";
import { jsPDF } from "jspdf";
import dayjs from "dayjs";
import Context from "../../Container/MonthContext";
import SchwingLogo from "../../Images/Schwing_Stetter_Logo.png";
import Grid from "@mui/material/Grid";
import "jspdf-autotable";

const PDFGenerator = ({ reportData, from, to }) => {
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
    const doc = new jsPDF("landscape");

    const leftLogoUrl = SchwingLogo;
    const rightLogoUrl = getImageFromLocalStorage();

    const leftLogoX = 5;
    const rightLogoX = doc.internal.pageSize.width - 55;
    const logoX = 10;
    const logoY = 3;

    const logoWidth = 50;
    const logoHeight = 15;
    const logoWidthY = 25;
    const logoHeightY = 25;
    const title = "Summary Report";
    const titleFontSize = 18;
    const titleY = 22;
    const textFontSize = 12;
    const textX = 40;
    const lineHeight = 4;
    const extraSpaceTextTable = 5;
    const PlantNameText = `Plant Name :  ${reportData.plant_type} / ${reportData.plant_sl}`;
    const OrderNumberText = `Order ID             :  ${reportData.order_name}`;
    const FromText = `From Date   :  ${dayjs(from).format("DD-MM-YYYY")}`;
    const CustomerName = `Customer Name :  ${reportData.cust_name}`;
    const ToText = `To Date       : ${dayjs(to).format("DD-MM-YYYY")}`;
    const SiteNameText = `Site Name          :  ${reportData.site_name}`;
    const recipes = reportData.data || [];

    const headers = [
      { title: "Batch No.", dataKey: "batch_no" },
      { title: "Date", dataKey: "date" },
      { title: "Start Time", dataKey: "st" },
      { title: "End Time", dataKey: "et" },
      { title: "Tot Agg1", dataKey: "totagg_1" },
      { title: "Tot Agg2", dataKey: "totagg_2" },
      { title: "Tot Agg3", dataKey: "totagg_3" },
      { title: "Tot Agg4", dataKey: "totagg_4" },
      { title: "Tot Agg5", dataKey: "totagg_5" },
      { title: "Tot Agg6", dataKey: "totagg_6" },
      { title: "Tot Cmt1", dataKey: "totcem_1" },
      { title: "Tot Cmt2", dataKey: "totcem_2" },
      { title: "Tot Cmt3", dataKey: "totcem_3" },
      { title: "Tot Cmt4", dataKey: "totcem_4" },
      { title: "Tot Cmt5", dataKey: "totcem_5" },
      { title: "Flyash", dataKey: "flyash" },
      { title: "Tot Wtr1", dataKey: "totwtr_1" },
      { title: "Tot Wtr2", dataKey: "totwtr_2" },
      { title: "Tot Wtr3", dataKey: "totwtr_3" },
      { title: "Tot Admix1", dataKey: "totadmix_1" },
      { title: "Tot Admix2", dataKey: "totadmix_2" },
      { title: "Tot Admix3", dataKey: "totadmix_3" },
      { title: "Tot Admix4", dataKey: "totadmix_4" },
      { title: "Grade", dataKey: "recipe_id" },
      { title: "Truck No.", dataKey: "truck_id" },
      { title: "Net Weight", dataKey: "net_weight" },
      { title: "Water Content Ratio", dataKey: "wtr_cemratio" },
      { title: "Batch Weight", dataKey: "total_a_wt" },
      { title: "Qty", dataKey: "prod_qty" },
      { title: "Accept/Reject", dataKey: "action" },
    ];

    // Filter out columns with all 0, 0.00, or "-" values
    const filteredHeaders = headers.filter((header) =>
      recipes.some(
        (row) =>
          row[header.dataKey] !== "0" &&
          row[header.dataKey] !== "0.00" &&
          row[header.dataKey] !== "-"
      )
    );

    // Filter out rows with all 0, 0.00, or "-" values in the relevant columns
    const tableData = recipes
      .filter((row) =>
        filteredHeaders.some(
          (header) =>
            row[header.dataKey] !== "0" &&
            row[header.dataKey] !== "0.00" &&
            row[header.dataKey] !== "-"
        )
      )
      .map((row) => {
        return filteredHeaders.reduce((acc, header) => {
          acc[header.dataKey] = row[header.dataKey];
          return acc;
        }, {});
      });

    function addPageContent(data) {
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

      let textY = titleY + lineHeight * 3;
      doc.setFontSize(textFontSize);
      doc.text(PlantNameText, textX, textY, { lineHeight: lineHeight });
      const spaceBetweenPlantNameAndOrderNumber = 150;
      const orderNumberTextY = textX + spaceBetweenPlantNameAndOrderNumber;
      doc.text(OrderNumberText, orderNumberTextY, textY, {
        lineHeight: lineHeight,
      });
      textY += lineHeight * 2;
      doc.text(FromText, textX, textY, { lineHeight: lineHeight });
      const spaceBetweenFromAndCustomer = 150;
      const CustomerX = textX + spaceBetweenFromAndCustomer;
      doc.text(CustomerName, CustomerX, textY, { lineHeight: lineHeight });
      textY += lineHeight * 2;
      doc.text(ToText, textX, textY, { lineHeight: lineHeight });
      const spaceBetweenToAndSiteName = 150;
      const siteX = textX + spaceBetweenToAndSiteName;
      doc.text(SiteNameText, siteX, textY, { lineHeight: lineHeight });
      const lineY = textY + lineHeight * 2;
      doc.line(5, lineY, doc.internal.pageSize.width - 5, lineY);
      data.settings.margin.top = lineY + extraSpaceTextTable + 5;
    }

    doc.autoTable({
      columns: filteredHeaders,
      body: tableData,
      theme: "striped",
      styles: {
        fontSize: 10,
        fontStyle: "normal",
        font: "times",
        lineWidth: 0.1,
        lineColor: [230, 230, 230],
      },
      headStyles: {
        fillColor: [0, 119, 179],
        textColor: [255, 255, 255],
      },
      margin: { top: 70 }, // Adjust this value to provide enough space for the header
      didDrawPage: (data) => addPageContent(data),
    });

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
