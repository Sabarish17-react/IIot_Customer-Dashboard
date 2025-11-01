import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { useContext, useEffect, useState } from "react";
import SchwingLogo from "../../Images/Schwing_Stetter_Logo.png";
import dayjs from "dayjs";
import Context from "../../Container/MonthContext";
import { useSelector } from "react-redux";

const tableHeadings = [
  {
    bno: "Batch No.",
    bdate: "Batch Date",
    cid: "Customer ID",
    rid: "Recipe ID",
    qty: "Qty Production",
  },
];

const PDFGenerator = ({ reportData, from, to }) => {
  const [pdfUrl, setPdfUrl] = useState(null);
  const { pdfUrlCh, setPdfUrlCh } = useContext(Context);
  const userId = useSelector((state) => state.defaultCustomer.userId);
  let CustomerLogo;
  let logo, drawWidth, drawHeight; // Define these variables at a higher scope

  if (sessionStorage.getItem("logo") === "1") {
    if (userId === "L1976") {
      CustomerLogo = `${process.env.PUBLIC_URL}/CustomerLogo/C1991_0.jpeg`;
    } else if (userId === "L1709") {
      CustomerLogo = `${process.env.PUBLIC_URL}/CustomerLogo/C1706_0.jpeg`;
    }
  }

  async function handleGeneratePDF() {
    const pdfDoc = await PDFDocument.create();
    const fontSize = 8.5;
    const pageWidth = 595;
    const pageHeight = 842;
    const title = "Schwing Stetter (India) Pvt. ltd.";

    const fromDate = dayjs(from).format("DD-MM-YYYY");
    const toDate = dayjs(to).format("DD-MM-YYYY");

    const data = [];
    for (let y in reportData.data) {
      data.push(reportData.data[y]);
    }

    const x = 30;
    const y = pageHeight - (tableHeadings.length - 2) * fontSize;

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const pageCount = Math.ceil(data.length / 15);
    let rowY = pageHeight - (tableHeadings.length - 2) * fontSize;
    let rowY2 = y;
    const imageBytes = await fetch(SchwingLogo).then((res) =>
      res.arrayBuffer()
    );

    const image = await pdfDoc.embedPng(imageBytes);
    if (CustomerLogo) {
      const imageBytes2 = await fetch(CustomerLogo).then((res) =>
        res.arrayBuffer()
      );
      let imageWidth, imageHeight;

      if (CustomerLogo.endsWith(".png")) {
        logo = await pdfDoc.embedPng(imageBytes2);
        const pngDims = logo.scale(1); // Get the natural size
        imageWidth = pngDims.width;
        imageHeight = pngDims.height;
      } else if (
        CustomerLogo.endsWith(".jpeg") ||
        CustomerLogo.endsWith(".jpg")
      ) {
        logo = await pdfDoc.embedJpg(imageBytes2);
        const jpgDims = logo.scale(1); // Get the natural size
        imageWidth = jpgDims.width;
        imageHeight = jpgDims.height;
      } else {
        throw new Error("The input is not a PNG or JPG file!");
      }
      const targetWidth = 110;
      const targetHeight = 75;

      const aspectRatio = imageWidth / imageHeight;

      if (imageWidth > imageHeight) {
        // Wider than tall
        drawWidth = targetWidth;
        drawHeight = targetWidth / aspectRatio;
      } else {
        // Taller than wide or square
        drawHeight = targetHeight;
        drawWidth = targetHeight * aspectRatio;
      }
    }

    for (let i = 0; i < pageCount; i++) {
      const startIndex = i * 27;
      const endIndex = Math.min(startIndex + 27, data.length); //sets how many rows should be rendered in one page
      const pageData = data.slice(startIndex, endIndex);

      if (pageData.length > 0) {
        //only if there is data the pdf will be generated
        rowY = 695;
        let page = pdfDoc.addPage([pageWidth, pageHeight]);
        let pageRowY = rowY;

        for (const element of pageData) {
          page.drawText(element.b_no.toString(), {
            x: x + 5,
            y: pageRowY,
            font,
            size: fontSize,
          });
          page.drawText(element.b_Date.toString(), {
            x: x + 65,
            y: pageRowY,
            font,
            size: fontSize,
          });
          page.drawText(element.cust_id.toString(), {
            x: x + 140,
            y: pageRowY,
            font,
            size: fontSize,
          });
          page.drawText(element.recp_id.toString(), {
            x: x + 305,
            y: pageRowY,
            font,
            size: fontSize,
          });
          page.drawText(element.qty.toString(), {
            x: x + 480,
            y: pageRowY,
            font,
            size: fontSize,
          });
          pageRowY -= 25;
        }

        if (endIndex === data.length) {
          let additionalRowY = Math.max(pageRowY);
          let total = 0;
          data.forEach((element) => {
            total += parseFloat(element.qty);
          });

          const additionalRowX = x;
          page.drawText("Total : ", {
            x: additionalRowX + 440,
            y: additionalRowY - 3,
            font,
            size: 10,
          });
          page.drawText(total.toFixed(4), {
            x: additionalRowX + 480,
            y: additionalRowY - 3,
            font,
            size: 10,
          });
        }
        page.drawText("Total Production Details", {
          x: 220,
          y: 775,
          size: 12,
          font,
        });
        page.drawText("Plant Sl No.:", {
          x: 50,
          y: 757,
          size: 12,
          font,
        });
        page.drawText(reportData.plant_sl, {
          x: 130,
          y: 757,
          size: 12,
          font,
        });
        page.drawText("Plant Name:", {
          x: 50,
          y: 740,
          size: 12,
          font,
        });
        page.drawText(reportData.plant_type, {
          x: 130,
          y: 740,
          size: 12,
          font,
        });
        page.drawText("From Time:", {
          x: 400,
          y: 757,
          size: 12,
          font,
        });
        page.drawText(fromDate.toString(), {
          x: 470,
          y: 757,
          size: 12,
          font,
        });
        page.drawText("To Time:", {
          x: 400,
          y: 740,
          size: 12,
          font,
        });
        page.drawText(toDate.toString(), {
          x: 470,
          y: 740,
          size: 12,
          font,
        });
        tableHeadings &&
          tableHeadings.forEach((header, rowIndex) => {
            rowY2 = y - (rowIndex + 16) * fontSize;

            page.drawText(header.bno.toString(), {
              x: x,
              y: rowY2,
              font,
              size: fontSize + 2,
            });
            page.drawText(header.bdate.toString(), {
              x: x + 60,
              y: rowY2,
              font,
              size: fontSize + 2,
            });
            page.drawText(header.cid.toString(), {
              x: x + 170,
              y: rowY2,
              font,
              size: fontSize + 2,
            });
            page.drawText(header.rid.toString(), {
              x: x + 335,
              y: rowY2,
              font,
              size: fontSize + 2,
            });
            page.drawText(header.qty.toString(), {
              x: x + 460,
              y: rowY2,
              font,
              size: fontSize + 2,
            });
          });

        page.drawText(title, {
          x: 170,
          y: 800,
          size: 18,
          font,
        });

        page.drawImage(image, {
          x: 20,
          y: 800,
          width: 100,
          height: 30,
        });

        if (sessionStorage.getItem("logo") === "1" && logo) {
          page.drawImage(logo, {
            x: 490,
            y: 770,
            width: drawWidth,
            height: drawHeight,
          });
        }

        //rendered lines to display as a teble for the data

        page.drawLine({
          start: { x: 150, y: pageRowY + 18 },
          end: { x: 150, y: 727 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 79, y: pageRowY + 18 },
          end: { x: 79, y: 727 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 320, y: pageRowY + 18 },
          end: { x: 320, y: 727 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });

        page.drawLine({
          start: { x: 480, y: pageRowY + 18 },
          end: { x: 480, y: 727 },
          thickness: 0.1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 25, y: 728 },
          end: { x: 570, y: 728 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 25, y: 708 },
          end: { x: 570, y: 708 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 570, y: 728 },
          end: { x: 570, y: pageRowY + 18 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 25, y: 728 },
          end: { x: 25, y: pageRowY + 18 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
        page.drawLine({
          start: { x: 25, y: pageRowY + 18 },
          end: { x: 570, y: pageRowY + 18 },
          thickness: 1,
          color: rgb(0.5, 0.5, 0.5),
          opacity: 0.75,
        });
      }
    }

    // Save the PDF
    const pdfBytes = await pdfDoc.save();

    setPdfUrlCh(
      URL.createObjectURL(new Blob([pdfBytes], { type: "application/pdf" }))
    );
  }

  useEffect(() => {
    handleGeneratePDF();
  }, []);

  return (
    <Grid container spacing={2} alignItems="center">
      {/* <Grid item xs={6}>
        <Button onClick={loadPdf} sx={{ marginBottom: "10px" }}>
          Load PDF
        </Button>
      </Grid>
      <Grid item xs={6}>
        <Button onClick={handleDownloadPDF} sx={{ marginBottom: "10px" }}>
          Download PDF
        </Button>
      </Grid>
      <Grid item xs={12} sx={{ height: "100%" }} className="center">
        <div
          id="pdf-container"
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            marginLeft: "26%",
          }}
        ></div>
      </Grid> */}
    </Grid>
  );
};

export default PDFGenerator;
