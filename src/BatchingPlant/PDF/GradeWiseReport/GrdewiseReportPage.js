import Grid from "@mui/material/Grid";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { useContext, useEffect, useState } from "react";
import SchwingLogo from "../../Images/Schwing_Stetter_Logo.png";
import dayjs from "dayjs";
import Context from "../../Container/MonthContext";
import { useSelector } from "react-redux";

const tableHeadings = [
  {
    bno: "Batch No",
    bdate: "Batch Date",
    cid: "Start Time",
    rid: "End Time",
    qty: "Quantity(C.um)",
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

    //console.log(MainData);

    const MainData = [];
    const data = [];
    for (let j in reportData.data) {
      MainData.push(reportData.data[j]);
      for (let k in MainData[j].data) {
        data.push(MainData[j].data[k]);
      }
    }

    const x = 30;
    const y = pageHeight - (tableHeadings.length - 2) * fontSize;

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const pageCount = Math.ceil(data.length / 15);
    let rowY = pageHeight - (tableHeadings.length - 2) * fontSize;
    let rowY2 = y;
    let rowY3 = y;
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

    MainData.forEach((value) => {
      for (let i = 0; i < pageCount; i++) {
        const startIndex = i * 27;
        const endIndex = Math.min(startIndex + 27, data.length);
        const pageData = value.data.slice(startIndex, endIndex);

        if (pageData.length > 0) {
          rowY2 = 650;
          let page = pdfDoc.addPage([pageWidth, pageHeight]);
          let pageRowY = rowY2 + 12;

          for (const element of pageData) {
            page.drawText(element.batch_no.toString(), {
              x: x + 22,
              y: pageRowY,
              font,
              size: fontSize,
            });
            page.drawText(element.batch_date.toString(), {
              x: x + 122,
              y: pageRowY,
              font,
              size: fontSize,
            });
            page.drawText(element.st.toString(), {
              x: x + 236,
              y: pageRowY,
              font,
              size: fontSize,
            });

            page.drawText(element.et.toString(), {
              x: x + 355,
              y: pageRowY,
              font,
              size: fontSize,
            });
            page.drawText(element.prod_qty.toString(), {
              x: x + 470,
              y: pageRowY,
              font,
              size: fontSize,
            });

            pageRowY -= 25;
          }
          page.drawText("Grade-wise Production Details", {
            x: 185,
            y: 775,
            size: 13,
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
              rowY3 = y - (rowIndex + 20) * fontSize;
              rowY = y - (rowIndex + 16.2) * fontSize;

              page.drawText(value.recipe_grade.toString(), {
                x: 490,
                y: rowY,
                font,
                size: fontSize + 3,
              });
              page.drawText("Recipe Grade : ", {
                x: 400,
                y: rowY,
                font,
                size: fontSize + 3,
              });

              page.drawText(value.recipe_name.toString(), {
                x: x + 90,
                y: rowY,
                font,
                size: fontSize + 3,
              });
              page.drawText("Recipe Name : ", {
                x: x,
                y: rowY,
                font,
                size: fontSize + 3,
              });

              page.drawText(header.bno.toString(), {
                x: x + 18,
                y: rowY3,
                font,
                size: fontSize + 2,
              });
              page.drawText(header.bdate.toString(), {
                x: x + 115,
                y: rowY3,
                font,
                size: fontSize + 2,
              });
              page.drawText(header.cid.toString(), {
                x: x + 227,
                y: rowY3,
                font,
                size: fontSize + 2,
              });
              page.drawText(header.rid.toString(), {
                x: x + 335,
                y: rowY3,
                font,
                size: fontSize + 2,
              });
              page.drawText(header.qty.toString(), {
                x: x + 455,
                y: rowY3,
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

          page.drawLine({
            start: { x: 116, y: pageRowY + 18 },
            end: { x: 116, y: rowY3 + 13.5 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 232, y: pageRowY + 18 },
            end: { x: 232, y: rowY3 + 13.5 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 348, y: pageRowY + 18 },
            end: { x: 348, y: rowY3 + 13.5 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });

          page.drawLine({
            start: { x: 464, y: pageRowY + 18 },
            end: { x: 464, y: rowY3 + 13.5 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 25, y: rowY3 - 5 },
            end: { x: 570, y: rowY3 - 5 },
            thickness: 1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 25, y: rowY3 + 13 },
            end: { x: 570, y: rowY3 + 13 },
            thickness: 1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 570, y: rowY3 + 13.5 },
            end: { x: 570, y: pageRowY + 18 },
            thickness: 1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 25, y: rowY3 + 13.5 },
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
    });

    // Save the PDF
    const pdfBytes = await pdfDoc.save();

    setPdfUrlCh(
      URL.createObjectURL(new Blob([pdfBytes], { type: "application/pdf" }))
    );
  }

  useEffect(() => {
    handleGeneratePDF();
  }, []);

  return <Grid container spacing={2} alignItems="center"></Grid>;
};

export default PDFGenerator;
