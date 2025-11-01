import Grid from "@mui/material/Grid";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { useContext, useEffect, useState } from "react";
import SchwingLogo from "../../Images/Schwing_Stetter_Logo.png";
import Context from "../../Container/MonthContext";
import { useSelector } from "react-redux";

const tableHeadings = [
  {
    agg: "Aggregate",
    cem: "Cement",
    wat: "Water",
    adm: "Admixture",
    sil: "Silica",
  },
];

const PDFGenerator = ({ batchHeaderData }) => {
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
    const dataHeaderTable = batchHeaderData;
    const pdfDoc = await PDFDocument.create();
    const fontSize = 8.5;
    const pageWidth = 595;
    const pageHeight = 842;
    const title = "Schwing Stetter (India) Pvt. ltd.";

    const x = 30;
    const y = pageHeight - (tableHeadings.length - 2) * fontSize;
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    let rowY = y;
    let rowY2 = y;
    let row2 = y;
    let row3 = y;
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

    dataHeaderTable.forEach((value, key) => {
      const aggStX1 = x;
      const aggStX2 = aggStX1 + 28.15;
      const aggStX3 = aggStX2 + 28.15;
      const aggStX4 = aggStX3 + 28.15;
      const aggStX5 = aggStX4 + 28.15;
      const aggStX6 = aggStX5 + 28.15;
      const cemStX1 = aggStX6 + 28.15;
      const cemStX2 = cemStX1 + 28.15;
      const cemStX3 = cemStX2 + 28.15;
      const cemStX4 = cemStX3 + 28.15;
      const cemStX5 = cemStX4 + 28.15;
      const watStX1 = cemStX5 + 28.15;
      const watStX2 = watStX1 + 28.15;
      const watStX3 = watStX2 + 28.15;
      const admStX1 = watStX3 + 22.15;
      const admStX2 = admStX1 + 28.15;
      const admStX3 = admStX2 + 28.15;
      const admStX4 = admStX3 + 28.15;
      const silStX1 = admStX4 + 40;

      const aggAtX1 = x;
      const aggAtX2 = aggAtX1 + 28.15;
      const aggAtX3 = aggAtX2 + 28.15;
      const aggAtX4 = aggAtX3 + 28.15;
      const aggAtX5 = aggAtX4 + 28.15;
      const aggAtX6 = aggAtX5 + 28.15;
      const cemAtX1 = aggAtX6 + 28.15;
      const cemAtX2 = cemAtX1 + 28.15;
      const cemAtX3 = cemAtX2 + 28.15;
      const cemAtX4 = cemAtX3 + 28.15;
      const cemAtX5 = cemAtX4 + 28.15;
      const watAtX1 = cemAtX5 + 28.15;
      const watAtX2 = watAtX1 + 28.15;
      const watAtX3 = watAtX2 + 28.15;
      const admAtX1 = watAtX3 + 22.15;
      const admAtX2 = admAtX1 + 28.15;
      const admAtX3 = admAtX2 + 28.15;
      const admAtX4 = admAtX3 + 28.15;
      const silAtX1 = admAtX4 + 40;

      const aggMoiX1 = x;
      const aggMoiX2 = aggMoiX1 + 28.15;
      const aggMoiX3 = aggMoiX2 + 28.15;
      const aggMoiX4 = aggMoiX3 + 28.15;
      const aggMoiX5 = aggMoiX4 + 28.15;
      const aggMoiX6 = aggMoiX5 + 28.15;
      const cemCorX1 = aggMoiX6 + 28.15;
      const cemCorX2 = cemCorX1 + 28.15;
      const cemCorX3 = cemCorX2 + 28.15;
      const cemCorX4 = cemCorX3 + 28.15;
      const cemCorX5 = cemCorX4 + 28.15;
      const watCorX1 = cemCorX5 + 28.15;
      const watCorX2 = watCorX1 + 28.15;
      const watCorX3 = watCorX2 + 28.15;
      const admCorX1 = watCorX3 + 22.15;
      const admCorX2 = admCorX1 + 28.15;
      const admCorX3 = admCorX2 + 28.15;
      const admCorX4 = admCorX3 + 28.15;
      const silCorX1 = admCorX4 + 40;
      const pageCount = Math.ceil(value.data.length / 15);
      for (let i = 0; i < pageCount; i++) {
        const startIndex = i * 15;
        const endIndex = Math.min(startIndex + 15, value.data.length);
        const pageData = value.data.slice(startIndex, endIndex);

        if (pageData.length > 0) {
          let page = pdfDoc.addPage([pageWidth, pageHeight]);

          page.drawText("Report Title:", {
            x: 30,
            y: 775,
            size: 12,
            font,
          });
          page.drawText("Batch Sheet", {
            x: 98,
            y: 775,
            size: 12,
            font,
          });
          page.drawText("Plant Sl No.:", {
            x: 230,
            y: 775,
            size: 12,
            font,
          });
          page.drawText(value.plant_sl_no, {
            x: 300,
            y: 775,
            size: 12,
            font,
          });
          page.drawText("Plant Name:", {
            x: 355,
            y: 775,
            size: 12,
            font,
          });
          page.drawText(value.plant_type, {
            x: 450,
            y: 775,
            size: 12,
            font,
          });
          page.drawText("Batch Start Time:", {
            x: 30,
            y: 757,
            size: 12,
            font,
          });
          page.drawText(value.Batch_St, {
            x: 130,
            y: 757,
            size: 11,
            font,
          });
          page.drawText("Batch End Time:", {
            x: 355,
            y: 757,
            size: 12,
            font,
          });
          page.drawText(value.batch_et, {
            x: 450,
            y: 757,
            size: 11,
            font,
          });
          page.drawText("Batch Number:", {
            x: 30,
            y: 735,
            size: 11,
            font,
          });
          page.drawText(value.batch_no, {
            x: 110,
            y: 735,
            size: 11,
            font,
          });
          page.drawText("Recipe Code:", {
            x: 230,
            y: 735,
            size: 11,
            font,
          });
          page.drawText(value.recp_id, {
            x: 305,
            y: 735,
            size: 8.5,
            font,
          });

          page.drawText("Production Qty:", {
            x: 428,
            y: 735,
            size: 11,
            font,
          });

          page.drawText(value.pdf_qty_lt, {
            x: 505,
            y: 735,
            size: 11,
            font,
          });
          page.drawText("Batcher Name:", {
            x: 30,
            y: 715,
            size: 11,
            font,
          });
          page.drawText("Stetter", {
            x: 110,
            y: 715,
            size: 11,
            font,
          });
          page.drawText("Recipe Name:", {
            x: 230,
            y: 715,
            size: 11,
            font,
          });
          page.drawText(value.recp_name, {
            x: 305,
            y: 715,
            size: 8.5,
            font,
          });
          page.drawText("With This Load:", {
            x: 428,
            y: 715,
            size: 11,
            font,
          });
          page.drawText(value.load_sent_qty, {
            x: 505,
            y: 715,
            size: 11,
            font,
          });
          page.drawText("Order Number:", {
            x: 30,
            y: 695,
            size: 11,
            font,
          });
          page.drawText(value.order_id, {
            x: 110,
            y: 695,
            size: 9,
            font,
          });
          page.drawText("Truck Number:", {
            x: 230,
            y: 695,
            size: 11,
            font,
          });
          page.drawText(value.truck_id, {
            x: 305,
            y: 695,
            size: 11,
            font,
          });
          page.drawText("Site:", {
            x: 428,
            y: 695,
            size: 11,
            font,
          });
          page.drawText(value.site, {
            x: 455,
            y: 695,
            size: 9,
            font,
          });
          page.drawText("Customer:", {
            x: 30,
            y: 675,
            size: 11,
            font,
          });
          page.drawText(value.cust_id, {
            x: 110,
            y: 675,
            size: 9,
            font,
          });
          page.drawText("Truck Driver:", {
            x: 230,
            y: 675,
            size: 11,
            font,
          });
          page.drawText(value.truck_driver, {
            x: 305,
            y: 675,
            size: 9,
            font,
          });
          page.drawText("Batch Size:", {
            x: 428,
            y: 675,
            size: 11,
            font,
          });
          page.drawText(value.prod_adj, {
            x: 505,
            y: 675,
            size: 11,
            font,
          });

          tableHeadings &&
            tableHeadings.forEach((header, rowIndex) => {
              rowY = y - (rowIndex + 25.5) * fontSize;
              row2 = y - (rowIndex + 27.5) * fontSize;
              row3 = y - (rowIndex + 28.5) * fontSize;
              rowY3 = row3;

              let splitAgg3 = value.agg3.split(" ");

              const aggX1 = x;
              const aggX2 = aggX1 + 28.15;
              const aggX3 = aggX2 + 28.15;
              const aggX4 = aggX3 + 28.15;
              const aggX5 = aggX4 + 28.15;
              const aggX6 = aggX5 + 28.15;
              const cemX1 = aggX6 + 28.15;
              const cemX2 = cemX1 + 28.15;
              const cemX3 = cemX2 + 28.15;
              const cemX4 = cemX3 + 28.15;
              const cemX5 = cemX4 + 28.15;
              const watX1 = cemX5 + 28.15;
              const watX2 = watX1 + 28.15;
              const watX3 = watX2 + 28.15;
              const admX1 = watX3 + 22.15;
              const admX2 = admX1 + 28.15;
              const admX3 = admX2 + 28.15;
              const admX4 = admX3 + 28.15;
              const silX1 = admX4 + 40;

              const aggX = x + 55;
              const cemX = aggX + 158.9;
              const watX = cemX + 115.75;
              const admX = watX + 95;
              const silX = admX + 80;

              page.drawText(header.agg.toString(), {
                x: aggX,
                y: rowY,
                font,
                size: fontSize,
              });
              page.drawText(header.cem.toString(), {
                x: cemX,
                y: rowY,
                font,
                size: fontSize,
              });
              page.drawText(header.wat.toString(), {
                x: watX,
                y: rowY,
                font,
                size: fontSize,
              });
              page.drawText(header.adm.toString(), {
                x: admX,
                y: rowY,
                font,
                size: fontSize,
              });
              page.drawText(header.sil.toString(), {
                x: silX,
                y: rowY,
                font,
                size: fontSize,
              });

              page.drawText(value.agg1.toString(), {
                x: aggX1,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.agg2.toString(), {
                x: aggX2,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.agg3.toString(), {
                x: aggX3,
                y: row2,
                font,
                size: 6,
              });
              // page.drawText(splitAgg3[0].toString(), {
              //   x: aggX3,
              //   y: row2,
              //   font,
              //   size: 6,
              // });
              // page.drawText(splitAgg3[1].toString(), {
              //   x: aggX3,
              //   y: row3,
              //   font,
              //   size: 6,
              // });

              page.drawText(value.agg4.toString(), {
                x: aggX4,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.agg5.toString(), {
                x: aggX5,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.agg6.toString(), {
                x: aggX6,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.cem1.toString(), {
                x: cemX1,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.cem2.toString(), {
                x: cemX2,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.cem3.toString(), {
                x: cemX3,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.cem4.toString(), {
                x: cemX4,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.cem5.toString(), {
                x: cemX5,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.wtr1.toString(), {
                x: watX1,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.wtr2.toString(), {
                x: watX2,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.wtr3.toString(), {
                x: watX3 - 10,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.adm1.toString(), {
                x: admX1,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.adm2.toString(), {
                x: admX2,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.adm3.toString(), {
                x: admX3,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.adm4.toString(), {
                x: admX4,
                y: row2,
                font,
                size: 6,
              });
              page.drawText(value.sil.toString(), {
                x: silX1,
                y: row2,
                font,
                size: 6,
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

          rowY = rowY3 - 15;
          rowY2 = rowY - 10;
          rowY3 = rowY2 - 10;

          for (const element of pageData) {
            page.drawText(element.Agg1_Stwt.toString(), {
              x: aggStX1,
              y: rowY,
              font,
              size: fontSize,
            });

            page.drawText(element.Agg2_Stwt.toString(), {
              x: aggStX2,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg3_Stwt.toString(), {
              x: aggStX3,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg4_Stwt.toString(), {
              x: aggStX4,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg5_Stwt.toString(), {
              x: aggStX5,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg6_Stwt.toString(), {
              x: aggStX6,
              y: rowY,
              font,
              size: fontSize,
            });

            page.drawText(element.Cem1_Stwt.toString(), {
              x: cemStX1,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem2_Stwt.toString(), {
              x: cemStX2,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem3_Stwt.toString(), {
              x: cemStX3,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem4_Stwt.toString(), {
              x: cemStX4,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem5_Stwt.toString(), {
              x: cemStX5,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr1_Stwt.toString(), {
              x: watStX1,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr2_Stwt.toString(), {
              x: watStX2,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr3_Stwt.toString(), {
              x: watStX3,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm1_Stwt.toString(), {
              x: admStX1,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm2_Stwt.toString(), {
              x: admStX2,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm3_Stwt.toString(), {
              x: admStX3,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm4_Stwt.toString(), {
              x: admStX4,
              y: rowY,
              font,
              size: fontSize,
            });
            page.drawText(element.Sil_Stwt.toString(), {
              x: silStX1,
              y: rowY,
              font,
              size: fontSize,
            });

            page.drawText(element.Agg1_Atwt.toString(), {
              x: aggAtX1,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg2_Atwt.toString(), {
              x: aggAtX2,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg3_Atwt.toString(), {
              x: aggAtX3,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg4_Atwt.toString(), {
              x: aggAtX4,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg5_Atwt.toString(), {
              x: aggAtX5,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg6_Atwt.toString(), {
              x: aggAtX6,
              y: rowY2,
              font,
              size: fontSize,
            });

            page.drawText(element.Cem1_Atwt.toString(), {
              x: cemAtX1,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem2_Atwt.toString(), {
              x: cemAtX2,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem3_Atwt.toString(), {
              x: cemAtX3,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem4_Atwt.toString(), {
              x: cemAtX4,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem5_Atwt.toString(), {
              x: cemAtX5,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr1_Atwt.toString(), {
              x: watAtX1,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr2_Atwt.toString(), {
              x: watAtX2,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr3_Atwt.toString(), {
              x: watAtX3,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm1_Atwt.toString(), {
              x: admAtX1,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm2_Atwt.toString(), {
              x: admAtX2,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm3_Atwt.toString(), {
              x: admAtX3,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm4_Atwt.toString(), {
              x: admAtX4,
              y: rowY2,
              font,
              size: fontSize,
            });
            page.drawText(element.Sil_Atwt.toString(), {
              x: silAtX1,
              y: rowY2,
              font,
              size: fontSize,
            });

            page.drawText(element.Agg1_Moi.toString(), {
              x: aggMoiX1,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg2_Moi.toString(), {
              x: aggMoiX2,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg3_Moi.toString(), {
              x: aggMoiX3,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg4_Moi.toString(), {
              x: aggMoiX4,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg5_Moi.toString(), {
              x: aggMoiX5,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Agg6_Moi.toString(), {
              x: aggMoiX6,
              y: rowY3,
              font,
              size: fontSize,
            });

            page.drawText(element.Cem1_Corr.toString(), {
              x: cemCorX1,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem2_Corr.toString(), {
              x: cemCorX2,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem3_Corr.toString(), {
              x: cemCorX3,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem4_Corr.toString(), {
              x: cemCorX4,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Cem5_Corr.toString(), {
              x: cemCorX5,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr1_Corr.toString(), {
              x: watCorX1,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr2_Corr.toString(), {
              x: watCorX2,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Wtr3_Corr.toString(), {
              x: watCorX3,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm1_Corr.toString(), {
              x: admCorX1,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm2_Corr.toString(), {
              x: admCorX2,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm3_Corr.toString(), {
              x: admCorX3,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Adm4_Corr.toString(), {
              x: admCorX4,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawText(element.Sil_Corr.toString(), {
              x: silCorX1,
              y: rowY3,
              font,
              size: fontSize,
            });
            page.drawLine({
              start: { x: 23, y: rowY3 - 5 },
              end: { x: silCorX1 + 20, y: rowY3 - 5 },
              thickness: 1,
              color: rgb(0.5, 0.5, 0.5),
              opacity: 0.75,
            });
            rowY -= 38;
            rowY2 -= 38;
            rowY3 -= 38;
          }

          if (endIndex === value.data.length) {
            // Calculate the Y position for the additional row(s)
            let additionalRowY = Math.max(rowY) - 10;
            let additionalRowY2 = additionalRowY - 15;
            let additionalRowY3 = additionalRowY2 - 15;
            let additionalRowY4 = additionalRowY3 - 37;

            const aggMoiX1 = x;
            const aggMoiX2 = aggMoiX1 + 28.15;
            const aggMoiX3 = aggMoiX2 + 28.15;
            const aggMoiX4 = aggMoiX3 + 28.15;
            const aggMoiX5 = aggMoiX4 + 28.15;
            const aggMoiX6 = aggMoiX5 + 28.15;
            const cemCorX1 = aggMoiX6 + 28.15;
            const cemCorX2 = cemCorX1 + 28.15;
            const cemCorX3 = cemCorX2 + 28.15;
            const cemCorX4 = cemCorX3 + 28.15;
            const cemCorX5 = cemCorX4 + 28.15;
            const watCorX1 = cemCorX5 + 28.15;
            const watCorX2 = watCorX1 + 28.15;
            const watCorX3 = watCorX2 + 28.15;
            const admCorX1 = watCorX3 + 22.15;
            const admCorX2 = admCorX1 + 28.15;
            const admCorX3 = admCorX2 + 28.15;
            const admCorX4 = admCorX3 + 28.15;
            const silCorX1 = admCorX4 + 40;

            // Draw the additional row(s)
            let newPageNeeded = false;

            if (additionalRowY > 100) {
              const additionalRowX1 = x;
              page.drawText("Total Weight in Kgs.", {
                x: additionalRowX1 + 215,
                y: additionalRowY - 4,
                font,
                size: 10,
              });

              let stwtTotal = 0;
              stwtTotal =
                Number(value.agg1_Stwt) +
                Number(value.agg2_Stwt) +
                Number(value.agg3_Stwt) +
                Number(value.agg4_Stwt) +
                Number(value.agg5_Stwt) +
                Number(value.agg6_Stwt) +
                Number(value.cem1_Stwt) +
                Number(value.cem2_Stwt) +
                Number(value.cem3_Stwt) +
                Number(value.cem4_Stwt) +
                Number(value.cem5_Stwt) +
                Number(value.wtr1_Stwt) +
                Number(value.wtr2_Stwt) +
                Number(value.wtr3_Stwt) +
                Number(value.adm1_Stwt) +
                Number(value.adm2_Stwt) +
                Number(value.adm3_Stwt) +
                Number(value.adm4_Stwt) +
                Number(value.sil_Stwt);
              page.drawLine({
                start: { x: 23, y: additionalRowY - 10 },
                end: { x: silCorX1 + 20, y: additionalRowY - 10 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY - 25 },
                end: { x: silCorX1 + 20, y: additionalRowY - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY - 10 },
                end: { x: 23, y: additionalRowY - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 189, y: additionalRowY - 25 },
                end: { x: 189, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 330, y: additionalRowY - 25 },
                end: { x: 330, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 410, y: additionalRowY - 25 },
                end: { x: 410, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 530, y: additionalRowY - 25 },
                end: { x: 530, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 562, y: additionalRowY - 10 },
                end: { x: 562, y: additionalRowY - 25 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });

              page.drawText(value.agg1_Stwt.toString(), {
                x: aggMoiX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg2_Stwt.toString(), {
                x: aggMoiX2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg3_Stwt.toString(), {
                x: aggMoiX3,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg4_Stwt.toString(), {
                x: aggMoiX4,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg5_Stwt.toString(), {
                x: aggMoiX5,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg6_Stwt.toString(), {
                x: aggMoiX6,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem1_Stwt.toString(), {
                x: cemCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem2_Stwt.toString(), {
                x: cemCorX2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem3_Stwt.toString(), {
                x: cemCorX3,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem4_Stwt.toString(), {
                x: cemCorX4 - 2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem5_Stwt.toString(), {
                x: cemCorX5,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.wtr1_Stwt.toString(), {
                x: watCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.wtr2_Stwt.toString(), {
                x: watCorX2 - 2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.wtr3_Stwt.toString(), {
                x: watCorX3 - 5,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm1_Stwt.toString(), {
                x: admCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm2_Stwt.toString(), {
                x: admCorX2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm3_Stwt.toString(), {
                x: admCorX3,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm4_Stwt.toString(), {
                x: admCorX4,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.sil_Stwt.toString(), {
                x: silCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              page.drawText(stwtTotal.toString(), {
                x: x + 189,
                y: additionalRowY4,
                font,
                size: fontSize,
              });
              page.drawText("Mass of Total Set Weight Targets in Kgs.:", {
                x: x + 30,
                y: additionalRowY4,
                font,
                size: fontSize,
              });

              let atwtTotal = 0;
              atwtTotal =
                Number(value.agg1_Atwt) +
                Number(value.agg2_Atwt) +
                Number(value.agg3_Atwt) +
                Number(value.agg4_Atwt) +
                Number(value.agg5_Atwt) +
                Number(value.agg6_Atwt) +
                Number(value.cem1_Atwt) +
                Number(value.cem2_Atwt) +
                Number(value.cem3_Atwt) +
                Number(value.cem4_Atwt) +
                Number(value.cem5_Atwt) +
                Number(value.wtr1_Atwt) +
                Number(value.wtr2_Atwt) +
                Number(value.wtr3_Atwt) +
                Number(value.adm1_Atwt) +
                Number(value.adm2_Atwt) +
                Number(value.adm3_Atwt) +
                Number(value.adm4_Atwt) +
                Number(value.sil_Atwt);

              // page.drawText("Total Actual Weight in Kgs.", {
              //   x: additionalRowX1 - 3,
              //   y: additionalRowY2 - 3,
              //   font,
              //   size: 10,
              // });

              page.drawLine({
                start: { x: 23, y: additionalRowY2 + 23 },
                end: { x: silCorX1 + 20, y: additionalRowY2 + 23 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY4 - 5 },
                end: { x: silCorX1 + 20, y: additionalRowY4 - 5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY2 - 10 },
                end: { x: 23, y: additionalRowY2 - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY4 + 12 },
                end: { x: 23, y: additionalRowY4 - 5.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 562, y: additionalRowY4 + 12 },
                end: { x: 562, y: additionalRowY4 - 5.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 280, y: additionalRowY4 + 12 },
                end: { x: 280, y: additionalRowY4 - 5.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY2 + 5 },
                end: { x: 23, y: additionalRowY2 + 23.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 562, y: additionalRowY2 + 5 },
                end: { x: 562, y: additionalRowY2 + 23.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 189, y: additionalRowY2 - 25 },
                end: { x: 189, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 330, y: additionalRowY2 - 25 },
                end: { x: 330, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 410, y: additionalRowY2 - 25 },
                end: { x: 410, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 530, y: additionalRowY2 - 25 },
                end: { x: 530, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 562, y: additionalRowY2 - 10 },
                end: { x: 562, y: additionalRowY2 - 25 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });

              page.drawText(value.agg1_Atwt.toString(), {
                x: aggMoiX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg2_Atwt.toString(), {
                x: aggMoiX2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg3_Atwt.toString(), {
                x: aggMoiX3,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg4_Atwt.toString(), {
                x: aggMoiX4,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg5_Atwt.toString(), {
                x: aggMoiX5,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.agg6_Atwt.toString(), {
                x: aggMoiX6,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem1_Atwt.toString(), {
                x: cemCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem2_Atwt.toString(), {
                x: cemCorX2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem3_Atwt.toString(), {
                x: cemCorX3,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem4_Atwt.toString(), {
                x: cemCorX4 - 2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.cem5_Atwt.toString(), {
                x: cemCorX5,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.wtr1_Atwt.toString(), {
                x: watCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.wtr2_Atwt.toString(), {
                x: watCorX2 - 2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.wtr3_Atwt.toString(), {
                x: watCorX3 - 5,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm1_Atwt.toString(), {
                x: admCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm2_Atwt.toString(), {
                x: admCorX2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm3_Atwt.toString(), {
                x: admCorX3,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.adm4_Atwt.toString(), {
                x: admCorX4,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(value.sil_Atwt.toString(), {
                x: silCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              page.drawText(atwtTotal.toString(), {
                x: x + 440,
                y: additionalRowY4,
                font,
                size: fontSize,
              });
              page.drawText("Mass of Total Actual Weight Targets in Kgs.:", {
                x: x + 270,
                y: additionalRowY4,
                font,
                size: fontSize,
              });

              let diffPerAgg1 = 0;
              let diffPerAgg2 = 0;
              let diffPerAgg3 = 0;
              let diffPerAgg4 = 0;
              let diffPerAgg5 = 0;
              let diffPerAgg6 = 0;
              let diffPerCem1 = 0;
              let diffPerCem2 = 0;
              let diffPerCem3 = 0;
              let diffPerCem4 = 0;
              let diffPerCem5 = 0;
              let diffPerWtr1 = 0;
              let diffPerWtr2 = 0;
              let diffPerWtr3 = 0;
              let diffPerAdm1 = 0;
              let diffPerAdm2 = 0;
              let diffPerAdm3 = 0;
              let diffPerAdm4 = 0;
              let diffPerSil = 0;

              Number(value.agg1_Atwt) !== 0
                ? (diffPerAgg1 =
                    ((Number(value.agg1_Stwt) - Number(value.agg1_Atwt)) /
                      Number(value.agg1_Stwt)) *
                    100)
                : (diffPerAgg1 = 0);

              Number(value.agg2_Atwt) !== 0
                ? (diffPerAgg2 =
                    ((Number(value.agg2_Stwt) - Number(value.agg2_Atwt)) /
                      Number(value.agg2_Stwt)) *
                    100)
                : (diffPerAgg2 = 0);

              Number(value.agg3_Atwt) !== 0
                ? (diffPerAgg3 =
                    ((Number(value.agg3_Stwt) - Number(value.agg3_Atwt)) /
                      Number(value.agg3_Stwt)) *
                    100)
                : (diffPerAgg3 = 0);

              Number(value.agg4_Atwt) !== 0
                ? (diffPerAgg4 =
                    ((Number(value.agg4_Stwt) - Number(value.agg4_Atwt)) /
                      Number(value.agg4_Stwt)) *
                    100)
                : (diffPerAgg4 = 0);

              Number(value.agg5_Atwt) !== 0
                ? (diffPerAgg5 =
                    ((Number(value.agg5_Stwt) - Number(value.agg5_Atwt)) /
                      Number(value.agg5_Stwt)) *
                    100)
                : (diffPerAgg5 = 0);

              Number(value.agg6_Atwt) !== 0
                ? (diffPerAgg6 =
                    ((Number(value.agg6_Stwt) - Number(value.agg6_Atwt)) /
                      Number(value.agg6_Stwt)) *
                    100)
                : (diffPerAgg6 = 0);

              Number(value.cem1_Atwt) !== 0
                ? (diffPerCem1 =
                    ((Number(value.cem1_Stwt) - Number(value.cem1_Atwt)) /
                      Number(value.cem1_Stwt)) *
                    100)
                : (diffPerCem1 = 0);

              Number(value.cem2_Atwt) !== 0
                ? (diffPerCem2 =
                    ((Number(value.cem2_Stwt) - Number(value.cem2_Atwt)) /
                      Number(value.cem2_Stwt)) *
                    100)
                : (diffPerCem2 = 0);

              Number(value.cem3_Atwt) !== 0
                ? (diffPerCem3 =
                    ((Number(value.cem3_Stwt) - Number(value.cem3_Atwt)) /
                      Number(value.cem3_Stwt)) *
                    100)
                : (diffPerCem3 = 0);

              Number(value.cem4_Atwt) !== 0
                ? (diffPerCem4 =
                    ((Number(value.cem4_Stwt) - Number(value.cem4_Atwt)) /
                      Number(value.cem4_Stwt)) *
                    100)
                : (diffPerCem4 = 0);

              Number(value.cem5_Atwt) !== 0
                ? (diffPerCem5 =
                    ((Number(value.cem5_Stwt) - Number(value.cem5_Atwt)) /
                      Number(value.cem5_Stwt)) *
                    100)
                : (diffPerCem5 = 0);

              Number(value.wtr1_Atwt) !== 0
                ? (diffPerWtr1 =
                    ((Number(value.wtr1_Stwt) - Number(value.wtr1_Atwt)) /
                      Number(value.wtr1_Stwt)) *
                    100)
                : (diffPerWtr1 = 0);

              Number(value.wtr2_Atwt) !== 0
                ? (diffPerWtr2 =
                    ((Number(value.wtr2_Stwt) - Number(value.wtr2_Atwt)) /
                      Number(value.wtr2_Stwt)) *
                    100)
                : (diffPerWtr2 = 0);

              Number(value.wtr3_Atwt) !== 0
                ? (diffPerWtr3 =
                    ((Number(value.wtr3_Stwt) - Number(value.wtr3_Atwt)) /
                      Number(value.wtr3_Stwt)) *
                    100)
                : (diffPerWtr3 = 0);

              Number(value.adm1_Atwt) !== 0
                ? (diffPerAdm1 =
                    ((Number(value.adm1_Stwt) - Number(value.adm1_Atwt)) /
                      Number(value.adm1_Stwt)) *
                    100)
                : (diffPerAdm1 = 0);

              Number(value.adm2_Atwt) !== 0
                ? (diffPerAdm2 =
                    ((Number(value.adm2_Stwt) - Number(value.adm2_Atwt)) /
                      Number(value.adm2_Stwt)) *
                    100)
                : (diffPerAdm2 = 0);
              Number(value.adm3_Atwt) !== 0
                ? (diffPerAdm3 =
                    ((Number(value.adm3_Stwt) - Number(value.adm3_Atwt)) /
                      Number(value.adm3_Stwt)) *
                    100)
                : (diffPerAdm3 = 0);
              Number(value.adm4_Atwt) !== 0
                ? (diffPerAdm4 =
                    ((Number(value.adm4_Stwt) - Number(value.adm4_Atwt)) /
                      Number(value.adm4_Stwt)) *
                    100)
                : (diffPerAdm4 = 0);
              Number(value.sil_Atwt) !== 0
                ? (diffPerSil =
                    ((Number(value.sil_Stwt) - Number(value.sil_Atwt)) /
                      Number(value.sil_Stwt)) *
                    100)
                : (diffPerSil = 0);

              page.drawText(diffPerAgg1.toFixed(2), {
                x: aggMoiX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAgg2.toFixed(2), {
                x: aggMoiX2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAgg3.toFixed(2), {
                x: aggMoiX3,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAgg4.toFixed(2), {
                x: aggMoiX4,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAgg5.toFixed(2), {
                x: aggMoiX5,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAgg6.toFixed(2), {
                x: aggMoiX6,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerCem1.toFixed(2), {
                x: cemCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerCem2.toFixed(2), {
                x: cemCorX2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerCem3.toFixed(2), {
                x: cemCorX3,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerCem4.toFixed(2), {
                x: cemCorX4 - 2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerCem5.toFixed(2), {
                x: cemCorX5,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerWtr1.toFixed(2), {
                x: watCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerWtr2.toFixed(2), {
                x: watCorX2 - 2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerWtr3.toFixed(2), {
                x: watCorX3 - 5,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAdm1.toFixed(2), {
                x: admCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAdm2.toFixed(2), {
                x: admCorX2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAdm3.toFixed(2), {
                x: admCorX3,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerAdm4.toFixed(2), {
                x: admCorX4,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              page.drawText(diffPerSil.toFixed(2), {
                x: silCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });

              page.drawLine({
                start: { x: 23, y: additionalRowY3 - 10 },
                end: { x: silCorX1 + 20, y: additionalRowY3 - 10 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY3 - 25 },
                end: { x: silCorX1 + 20, y: additionalRowY3 - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 23, y: additionalRowY3 - 10 },
                end: { x: 23, y: additionalRowY3 - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 189, y: additionalRowY3 - 25 },
                end: { x: 189, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 330, y: additionalRowY3 - 25 },
                end: { x: 330, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 410, y: additionalRowY3 - 25 },
                end: { x: 410, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 530, y: additionalRowY3 - 25 },
                end: { x: 530, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              page.drawLine({
                start: { x: 562, y: additionalRowY3 - 10 },
                end: { x: 562, y: additionalRowY3 - 25 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
            } else {
              newPageNeeded = true;
            }

            if (newPageNeeded) {
              let newPage = pdfDoc.addPage([pageWidth, pageHeight]);

              additionalRowY = 800;
              additionalRowY2 = additionalRowY - 15;
              additionalRowY3 = additionalRowY2 - 15;
              additionalRowY4 = additionalRowY3 - 37;

              const additionalRowX1 = x;
              newPage.drawText("Total Weight in Kgs.", {
                x: additionalRowX1 + 215,
                y: additionalRowY - 4,
                font,
                size: 10,
              });

              let stwtTotal = 0;
              stwtTotal =
                Number(value.agg1_Stwt) +
                Number(value.agg2_Stwt) +
                Number(value.agg3_Stwt) +
                Number(value.agg4_Stwt) +
                Number(value.agg5_Stwt) +
                Number(value.agg6_Stwt) +
                Number(value.cem1_Stwt) +
                Number(value.cem2_Stwt) +
                Number(value.cem3_Stwt) +
                Number(value.cem4_Stwt) +
                Number(value.cem5_Stwt) +
                Number(value.wtr1_Stwt) +
                Number(value.wtr2_Stwt) +
                Number(value.wtr3_Stwt) +
                Number(value.adm1_Stwt) +
                Number(value.adm2_Stwt) +
                Number(value.adm3_Stwt) +
                Number(value.adm4_Stwt) +
                Number(value.sil_Stwt);
              newPage.drawLine({
                start: { x: 23, y: additionalRowY - 10 },
                end: { x: silCorX1 + 20, y: additionalRowY - 10 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY - 25 },
                end: { x: silCorX1 + 20, y: additionalRowY - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY - 10 },
                end: { x: 23, y: additionalRowY - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 189, y: additionalRowY - 25 },
                end: { x: 189, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 330, y: additionalRowY - 25 },
                end: { x: 330, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 410, y: additionalRowY - 25 },
                end: { x: 410, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 530, y: additionalRowY - 25 },
                end: { x: 530, y: additionalRowY - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 562, y: additionalRowY - 10 },
                end: { x: 562, y: additionalRowY - 25 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });

              newPage.drawText(value.agg1_Stwt.toString(), {
                x: aggMoiX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg2_Stwt.toString(), {
                x: aggMoiX2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg3_Stwt.toString(), {
                x: aggMoiX3,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg4_Stwt.toString(), {
                x: aggMoiX4,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg5_Stwt.toString(), {
                x: aggMoiX5,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg6_Stwt.toString(), {
                x: aggMoiX6,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem1_Stwt.toString(), {
                x: cemCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem2_Stwt.toString(), {
                x: cemCorX2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem3_Stwt.toString(), {
                x: cemCorX3,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem4_Stwt.toString(), {
                x: cemCorX4 - 2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem5_Stwt.toString(), {
                x: cemCorX5,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.wtr1_Stwt.toString(), {
                x: watCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.wtr2_Stwt.toString(), {
                x: watCorX2 - 2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.wtr3_Stwt.toString(), {
                x: watCorX3 - 5,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm1_Stwt.toString(), {
                x: admCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm2_Stwt.toString(), {
                x: admCorX2,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm3_Stwt.toString(), {
                x: admCorX3,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm4_Stwt.toString(), {
                x: admCorX4,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.sil_Stwt.toString(), {
                x: silCorX1,
                y: additionalRowY - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(stwtTotal.toString(), {
                x: x + 189,
                y: additionalRowY4,
                font,
                size: fontSize,
              });
              newPage.drawText("Mass of Total Set Weight Targets in Kgs.:", {
                x: x + 30,
                y: additionalRowY4,
                font,
                size: fontSize,
              });

              let atwtTotal = 0;
              atwtTotal =
                Number(value.agg1_Atwt) +
                Number(value.agg2_Atwt) +
                Number(value.agg3_Atwt) +
                Number(value.agg4_Atwt) +
                Number(value.agg5_Atwt) +
                Number(value.agg6_Atwt) +
                Number(value.cem1_Atwt) +
                Number(value.cem2_Atwt) +
                Number(value.cem3_Atwt) +
                Number(value.cem4_Atwt) +
                Number(value.cem5_Atwt) +
                Number(value.wtr1_Atwt) +
                Number(value.wtr2_Atwt) +
                Number(value.wtr3_Atwt) +
                Number(value.adm1_Atwt) +
                Number(value.adm2_Atwt) +
                Number(value.adm3_Atwt) +
                Number(value.adm4_Atwt) +
                Number(value.sil_Atwt);

              // newPage.drawText("Total Actual Weight in Kgs.", {
              //   x: additionalRowX1 - 3,
              //   y: additionalRowY2 - 3,
              //   font,
              //   size: 10,
              // });

              newPage.drawLine({
                start: { x: 23, y: additionalRowY2 + 23 },
                end: { x: silCorX1 + 20, y: additionalRowY2 + 23 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY4 - 5 },
                end: { x: silCorX1 + 20, y: additionalRowY4 - 5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY2 - 10 },
                end: { x: 23, y: additionalRowY2 - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY4 + 12 },
                end: { x: 23, y: additionalRowY4 - 5.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 562, y: additionalRowY4 + 12 },
                end: { x: 562, y: additionalRowY4 - 5.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 280, y: additionalRowY4 + 12 },
                end: { x: 280, y: additionalRowY4 - 5.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY2 + 5 },
                end: { x: 23, y: additionalRowY2 + 23.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 562, y: additionalRowY2 + 5 },
                end: { x: 562, y: additionalRowY2 + 23.5 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 189, y: additionalRowY2 - 25 },
                end: { x: 189, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 330, y: additionalRowY2 - 25 },
                end: { x: 330, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 410, y: additionalRowY2 - 25 },
                end: { x: 410, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 530, y: additionalRowY2 - 25 },
                end: { x: 530, y: additionalRowY2 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 562, y: additionalRowY2 - 10 },
                end: { x: 562, y: additionalRowY2 - 25 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });

              newPage.drawText(value.agg1_Atwt.toString(), {
                x: aggMoiX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg2_Atwt.toString(), {
                x: aggMoiX2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg3_Atwt.toString(), {
                x: aggMoiX3,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg4_Atwt.toString(), {
                x: aggMoiX4,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg5_Atwt.toString(), {
                x: aggMoiX5,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.agg6_Atwt.toString(), {
                x: aggMoiX6,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem1_Atwt.toString(), {
                x: cemCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem2_Atwt.toString(), {
                x: cemCorX2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem3_Atwt.toString(), {
                x: cemCorX3,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem4_Atwt.toString(), {
                x: cemCorX4 - 2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.cem5_Atwt.toString(), {
                x: cemCorX5,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.wtr1_Atwt.toString(), {
                x: watCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.wtr2_Atwt.toString(), {
                x: watCorX2 - 2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.wtr3_Atwt.toString(), {
                x: watCorX3 - 5,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm1_Atwt.toString(), {
                x: admCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm2_Atwt.toString(), {
                x: admCorX2,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm3_Atwt.toString(), {
                x: admCorX3,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.adm4_Atwt.toString(), {
                x: admCorX4,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(value.sil_Atwt.toString(), {
                x: silCorX1,
                y: additionalRowY2 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(atwtTotal.toString(), {
                x: x + 440,
                y: additionalRowY4,
                font,
                size: fontSize,
              });
              newPage.drawText("Mass of Total Actual Weight Targets in Kgs.:", {
                x: x + 270,
                y: additionalRowY4,
                font,
                size: fontSize,
              });

              let diffPerAgg1 = 0;
              let diffPerAgg2 = 0;
              let diffPerAgg3 = 0;
              let diffPerAgg4 = 0;
              let diffPerAgg5 = 0;
              let diffPerAgg6 = 0;
              let diffPerCem1 = 0;
              let diffPerCem2 = 0;
              let diffPerCem3 = 0;
              let diffPerCem4 = 0;
              let diffPerCem5 = 0;
              let diffPerWtr1 = 0;
              let diffPerWtr2 = 0;
              let diffPerWtr3 = 0;
              let diffPerAdm1 = 0;
              let diffPerAdm2 = 0;
              let diffPerAdm3 = 0;
              let diffPerAdm4 = 0;
              let diffPerSil = 0;

              Number(value.agg1_Atwt) !== 0
                ? (diffPerAgg1 =
                    ((Number(value.agg1_Stwt) - Number(value.agg1_Atwt)) /
                      Number(value.agg1_Stwt)) *
                    100)
                : (diffPerAgg1 = 0);

              Number(value.agg2_Atwt) !== 0
                ? (diffPerAgg2 =
                    ((Number(value.agg2_Stwt) - Number(value.agg2_Atwt)) /
                      Number(value.agg2_Stwt)) *
                    100)
                : (diffPerAgg2 = 0);

              Number(value.agg3_Atwt) !== 0
                ? (diffPerAgg3 =
                    ((Number(value.agg3_Stwt) - Number(value.agg3_Atwt)) /
                      Number(value.agg3_Stwt)) *
                    100)
                : (diffPerAgg3 = 0);

              Number(value.agg4_Atwt) !== 0
                ? (diffPerAgg4 =
                    ((Number(value.agg4_Stwt) - Number(value.agg4_Atwt)) /
                      Number(value.agg4_Stwt)) *
                    100)
                : (diffPerAgg4 = 0);

              Number(value.agg5_Atwt) !== 0
                ? (diffPerAgg5 =
                    ((Number(value.agg5_Stwt) - Number(value.agg5_Atwt)) /
                      Number(value.agg5_Stwt)) *
                    100)
                : (diffPerAgg5 = 0);

              Number(value.agg6_Atwt) !== 0
                ? (diffPerAgg6 =
                    ((Number(value.agg6_Stwt) - Number(value.agg6_Atwt)) /
                      Number(value.agg6_Stwt)) *
                    100)
                : (diffPerAgg6 = 0);

              Number(value.cem1_Atwt) !== 0
                ? (diffPerCem1 =
                    ((Number(value.cem1_Stwt) - Number(value.cem1_Atwt)) /
                      Number(value.cem1_Stwt)) *
                    100)
                : (diffPerCem1 = 0);

              Number(value.cem2_Atwt) !== 0
                ? (diffPerCem2 =
                    ((Number(value.cem2_Stwt) - Number(value.cem2_Atwt)) /
                      Number(value.cem2_Stwt)) *
                    100)
                : (diffPerCem2 = 0);

              Number(value.cem3_Atwt) !== 0
                ? (diffPerCem3 =
                    ((Number(value.cem3_Stwt) - Number(value.cem3_Atwt)) /
                      Number(value.cem3_Stwt)) *
                    100)
                : (diffPerCem3 = 0);

              Number(value.cem4_Atwt) !== 0
                ? (diffPerCem4 =
                    ((Number(value.cem4_Stwt) - Number(value.cem4_Atwt)) /
                      Number(value.cem4_Stwt)) *
                    100)
                : (diffPerCem4 = 0);

              Number(value.cem5_Atwt) !== 0
                ? (diffPerCem5 =
                    ((Number(value.cem5_Stwt) - Number(value.cem5_Atwt)) /
                      Number(value.cem5_Stwt)) *
                    100)
                : (diffPerCem5 = 0);

              Number(value.wtr1_Atwt) !== 0
                ? (diffPerWtr1 =
                    ((Number(value.wtr1_Stwt) - Number(value.wtr1_Atwt)) /
                      Number(value.wtr1_Stwt)) *
                    100)
                : (diffPerWtr1 = 0);

              Number(value.wtr2_Atwt) !== 0
                ? (diffPerWtr2 =
                    ((Number(value.wtr2_Stwt) - Number(value.wtr2_Atwt)) /
                      Number(value.wtr2_Stwt)) *
                    100)
                : (diffPerWtr2 = 0);

              Number(value.wtr3_Atwt) !== 0
                ? (diffPerWtr3 =
                    ((Number(value.wtr3_Stwt) - Number(value.wtr3_Atwt)) /
                      Number(value.wtr3_Stwt)) *
                    100)
                : (diffPerWtr3 = 0);

              Number(value.adm1_Atwt) !== 0
                ? (diffPerAdm1 =
                    ((Number(value.adm1_Stwt) - Number(value.adm1_Atwt)) /
                      Number(value.adm1_Stwt)) *
                    100)
                : (diffPerAdm1 = 0);

              Number(value.adm2_Atwt) !== 0
                ? (diffPerAdm2 =
                    ((Number(value.adm2_Stwt) - Number(value.adm2_Atwt)) /
                      Number(value.adm2_Stwt)) *
                    100)
                : (diffPerAdm2 = 0);
              Number(value.adm3_Atwt) !== 0
                ? (diffPerAdm3 =
                    ((Number(value.adm3_Stwt) - Number(value.adm3_Atwt)) /
                      Number(value.adm3_Stwt)) *
                    100)
                : (diffPerAdm3 = 0);
              Number(value.adm4_Atwt) !== 0
                ? (diffPerAdm4 =
                    ((Number(value.adm4_Stwt) - Number(value.adm4_Atwt)) /
                      Number(value.adm4_Stwt)) *
                    100)
                : (diffPerAdm4 = 0);
              Number(value.sil_Atwt) !== 0
                ? (diffPerSil =
                    ((Number(value.sil_Stwt) - Number(value.sil_Atwt)) /
                      Number(value.sil_Stwt)) *
                    100)
                : (diffPerSil = 0);

              newPage.drawText(diffPerAgg1.toFixed(2), {
                x: aggMoiX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAgg2.toFixed(2), {
                x: aggMoiX2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAgg3.toFixed(2), {
                x: aggMoiX3,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAgg4.toFixed(2), {
                x: aggMoiX4,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAgg5.toFixed(2), {
                x: aggMoiX5,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAgg6.toFixed(2), {
                x: aggMoiX6,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerCem1.toFixed(2), {
                x: cemCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerCem2.toFixed(2), {
                x: cemCorX2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerCem3.toFixed(2), {
                x: cemCorX3,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerCem4.toFixed(2), {
                x: cemCorX4 - 2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerCem5.toFixed(2), {
                x: cemCorX5,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerWtr1.toFixed(2), {
                x: watCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerWtr2.toFixed(2), {
                x: watCorX2 - 2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerWtr3.toFixed(2), {
                x: watCorX3 - 5,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAdm1.toFixed(2), {
                x: admCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAdm2.toFixed(2), {
                x: admCorX2,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAdm3.toFixed(2), {
                x: admCorX3,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerAdm4.toFixed(2), {
                x: admCorX4,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });
              newPage.drawText(diffPerSil.toFixed(2), {
                x: silCorX1,
                y: additionalRowY3 - 20,
                font,
                size: fontSize,
              });

              newPage.drawLine({
                start: { x: 23, y: additionalRowY3 - 10 },
                end: { x: silCorX1 + 20, y: additionalRowY3 - 10 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY3 - 25 },
                end: { x: silCorX1 + 20, y: additionalRowY3 - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 23, y: additionalRowY3 - 10 },
                end: { x: 23, y: additionalRowY3 - 25 },
                thickness: 1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 189, y: additionalRowY3 - 25 },
                end: { x: 189, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 330, y: additionalRowY3 - 25 },
                end: { x: 330, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 410, y: additionalRowY3 - 25 },
                end: { x: 410, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 530, y: additionalRowY3 - 25 },
                end: { x: 530, y: additionalRowY3 - 10 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });
              newPage.drawLine({
                start: { x: 562, y: additionalRowY3 - 10 },
                end: { x: 562, y: additionalRowY3 - 25 },
                thickness: 0.1,
                color: rgb(0.5, 0.5, 0.5),
                opacity: 0.75,
              });

              // if (newPageNeededStwt) {
              //   newPage.drawText("Total Weight in Kgs.", {
              //     x: additionalRowX1 - 3,
              //     y: additionalRowY - 3,
              //     font,
              //     size: 10,
              //   });
              //   let stwtTotal = 0;
              //   stwtTotal =
              //     Number(value.agg1_Stwt) +
              //     Number(value.agg2_Stwt) +
              //     Number(value.agg3_Stwt) +
              //     Number(value.agg4_Stwt) +
              //     Number(value.agg5_Stwt) +
              //     Number(value.agg6_Stwt) +
              //     Number(value.cem1_Stwt) +
              //     Number(value.cem2_Stwt) +
              //     Number(value.cem3_Stwt) +
              //     Number(value.cem4_Stwt) +
              //     Number(value.cem5_Stwt) +
              //     Number(value.wtr1_Stwt) +
              //     Number(value.wtr2_Stwt) +
              //     Number(value.wtr3_Stwt) +
              //     Number(value.adm1_Stwt) +
              //     Number(value.adm2_Stwt) +
              //     Number(value.adm3_Stwt) +
              //     Number(value.adm4_Stwt) +
              //     Number(value.sil_Stwt);
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY - 10 },
              //     end: { x: silCorX1 + 20, y: additionalRowY - 10 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY - 25 },
              //     end: { x: silCorX1 + 20, y: additionalRowY - 25 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY - 10 },
              //     end: { x: 23, y: additionalRowY - 25 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 189, y: additionalRowY - 25 },
              //     end: { x: 189, y: additionalRowY - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 330, y: additionalRowY - 25 },
              //     end: { x: 330, y: additionalRowY - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 410, y: additionalRowY - 25 },
              //     end: { x: 410, y: additionalRowY - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 530, y: additionalRowY - 25 },
              //     end: { x: 530, y: additionalRowY - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 562, y: additionalRowY - 10 },
              //     end: { x: 562, y: additionalRowY - 25 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });

              //   newPage.drawText(value.agg1_Stwt.toString(), {
              //     x: aggMoiX1,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg2_Stwt.toString(), {
              //     x: aggMoiX2,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg3_Stwt.toString(), {
              //     x: aggMoiX3,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg4_Stwt.toString(), {
              //     x: aggMoiX4,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg5_Stwt.toString(), {
              //     x: aggMoiX5,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg6_Stwt.toString(), {
              //     x: aggMoiX6,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem1_Stwt.toString(), {
              //     x: cemCorX1,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem2_Stwt.toString(), {
              //     x: cemCorX2,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem3_Stwt.toString(), {
              //     x: cemCorX3,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem4_Stwt.toString(), {
              //     x: cemCorX4 - 2,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem5_Stwt.toString(), {
              //     x: cemCorX5,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.wtr1_Stwt.toString(), {
              //     x: watCorX1,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.wtr2_Stwt.toString(), {
              //     x: watCorX2 - 2,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.wtr3_Stwt.toString(), {
              //     x: watCorX3 - 5,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm1_Stwt.toString(), {
              //     x: admCorX1,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm2_Stwt.toString(), {
              //     x: admCorX2,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm3_Stwt.toString(), {
              //     x: admCorX3,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm4_Stwt.toString(), {
              //     x: admCorX4,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.sil_Stwt.toString(), {
              //     x: silCorX1,
              //     y: additionalRowY - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   // newPage.drawText(stwtTotal.toString(), {
              //   //   x: silCorX1 - 8,
              //   //   y: additionalRowY - 38,
              //   //   font,
              //   //   size: fontSize,
              //   // });
              //   // newPage.drawText("Mass of Total Set Weight Targets in Kgs.:", {
              //   //   x: silCorX1 - 170,
              //   //   y: additionalRowY - 38,
              //   //   font,
              //   //   size: fontSize,
              //   // });
              // }
              // if (newPageNeededAtwt) {
              //   newPageNeededStwt
              //     ? (additionalRowY2 = 760)
              //     : (additionalRowY2 = 800);

              //   let atwtTotal = 0;
              //   atwtTotal =
              //     Number(value.agg1_Atwt) +
              //     Number(value.agg2_Atwt) +
              //     Number(value.agg3_Atwt) +
              //     Number(value.agg4_Atwt) +
              //     Number(value.agg5_Atwt) +
              //     Number(value.agg6_Atwt) +
              //     Number(value.cem1_Atwt) +
              //     Number(value.cem2_Atwt) +
              //     Number(value.cem3_Atwt) +
              //     Number(value.cem4_Atwt) +
              //     Number(value.cem5_Atwt) +
              //     Number(value.wtr1_Atwt) +
              //     Number(value.wtr2_Atwt) +
              //     Number(value.wtr3_Atwt) +
              //     Number(value.adm1_Atwt) +
              //     Number(value.adm2_Atwt) +
              //     Number(value.adm3_Atwt) +
              //     Number(value.adm4_Atwt) +
              //     Number(value.sil_Atwt);
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY2 - 10 },
              //     end: { x: silCorX1 + 20, y: additionalRowY2 - 10 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY2 - 25 },
              //     end: { x: silCorX1 + 20, y: additionalRowY2 - 25 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY2 - 10 },
              //     end: { x: 23, y: additionalRowY2 - 25 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 189, y: additionalRowY2 - 25 },
              //     end: { x: 189, y: additionalRowY2 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 330, y: additionalRowY2 - 25 },
              //     end: { x: 330, y: additionalRowY2 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 410, y: additionalRowY2 - 25 },
              //     end: { x: 410, y: additionalRowY2 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 530, y: additionalRowY2 - 25 },
              //     end: { x: 530, y: additionalRowY2 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 562, y: additionalRowY2 - 10 },
              //     end: { x: 562, y: additionalRowY2 - 25 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });

              //   newPage.drawText(value.agg1_Atwt.toString(), {
              //     x: aggMoiX1,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg2_Atwt.toString(), {
              //     x: aggMoiX2,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg3_Atwt.toString(), {
              //     x: aggMoiX3,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg4_Atwt.toString(), {
              //     x: aggMoiX4,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg5_Atwt.toString(), {
              //     x: aggMoiX5,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.agg6_Atwt.toString(), {
              //     x: aggMoiX6,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem1_Atwt.toString(), {
              //     x: cemCorX1,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem2_Atwt.toString(), {
              //     x: cemCorX2,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem3_Atwt.toString(), {
              //     x: cemCorX3,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem4_Atwt.toString(), {
              //     x: cemCorX4 - 2,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.cem5_Atwt.toString(), {
              //     x: cemCorX5,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.wtr1_Atwt.toString(), {
              //     x: watCorX1,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.wtr2_Atwt.toString(), {
              //     x: watCorX2 - 2,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.wtr3_Atwt.toString(), {
              //     x: watCorX3 - 5,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm1_Atwt.toString(), {
              //     x: admCorX1,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm2_Atwt.toString(), {
              //     x: admCorX2,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm3_Atwt.toString(), {
              //     x: admCorX3,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.adm4_Atwt.toString(), {
              //     x: admCorX4,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(value.sil_Atwt.toString(), {
              //     x: silCorX1,
              //     y: additionalRowY2 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   // newPage.drawText(atwtTotal.toString(), {
              //   //   x: silCorX1 - 8,
              //   //   y: additionalRowY2 - 38,
              //   //   font,
              //   //   size: fontSize,
              //   // });
              //   // newPage.drawText(
              //   //   "Mass of Total Actual Weight Targets in Kgs.:",
              //   //   {
              //   //     x: silCorX1 - 180,
              //   //     y: additionalRowY2 - 38,
              //   //     font,
              //   //     size: fontSize,
              //   //   }
              //   // );
              // }
              // if (newPageNeededCorr) {
              //   newPageNeededStwt && newPageNeededAtwt
              //     ? (additionalRowY3 = 720)
              //     : newPageNeededAtwt
              //     ? (additionalRowY3 = 760)
              //     : (additionalRowY3 = 800);

              //   let diffPerAgg1 = 0;
              //   let diffPerAgg2 = 0;
              //   let diffPerAgg3 = 0;
              //   let diffPerAgg4 = 0;
              //   let diffPerAgg5 = 0;
              //   let diffPerAgg6 = 0;
              //   let diffPerCem1 = 0;
              //   let diffPerCem2 = 0;
              //   let diffPerCem3 = 0;
              //   let diffPerCem4 = 0;
              //   let diffPerCem5 = 0;
              //   let diffPerWtr1 = 0;
              //   let diffPerWtr2 = 0;
              //   let diffPerWtr3 = 0;
              //   let diffPerAdm1 = 0;
              //   let diffPerAdm2 = 0;
              //   let diffPerAdm3 = 0;
              //   let diffPerAdm4 = 0;
              //   let diffPerSil = 0;

              //   Number(value.agg1_Atwt) !== 0
              //     ? (diffPerAgg1 =
              //         ((Number(value.agg1_Stwt) - Number(value.agg1_Atwt)) /
              //           Number(value.agg1_Stwt)) *
              //         100)
              //     : (diffPerAgg1 = 0);

              //   Number(value.agg2_Atwt) !== 0
              //     ? (diffPerAgg2 =
              //         ((Number(value.agg2_Stwt) - Number(value.agg2_Atwt)) /
              //           Number(value.agg2_Stwt)) *
              //         100)
              //     : (diffPerAgg2 = 0);

              //   Number(value.agg3_Atwt) !== 0
              //     ? (diffPerAgg3 =
              //         ((Number(value.agg3_Stwt) - Number(value.agg3_Atwt)) /
              //           Number(value.agg3_Stwt)) *
              //         100)
              //     : (diffPerAgg3 = 0);

              //   Number(value.agg4_Atwt) !== 0
              //     ? (diffPerAgg4 =
              //         ((Number(value.agg4_Stwt) - Number(value.agg4_Atwt)) /
              //           Number(value.agg4_Stwt)) *
              //         100)
              //     : (diffPerAgg4 = 0);

              //   Number(value.agg5_Atwt) !== 0
              //     ? (diffPerAgg5 =
              //         ((Number(value.agg5_Stwt) - Number(value.agg5_Atwt)) /
              //           Number(value.agg5_Stwt)) *
              //         100)
              //     : (diffPerAgg5 = 0);

              //   Number(value.agg6_Atwt) !== 0
              //     ? (diffPerAgg6 =
              //         ((Number(value.agg6_Stwt) - Number(value.agg6_Atwt)) /
              //           Number(value.agg6_Stwt)) *
              //         100)
              //     : (diffPerAgg6 = 0);

              //   Number(value.cem1_Atwt) !== 0
              //     ? (diffPerCem1 =
              //         ((Number(value.cem1_Stwt) - Number(value.cem1_Atwt)) /
              //           Number(value.cem1_Stwt)) *
              //         100)
              //     : (diffPerCem1 = 0);

              //   Number(value.cem2_Atwt) !== 0
              //     ? (diffPerCem2 =
              //         ((Number(value.cem2_Stwt) - Number(value.cem2_Atwt)) /
              //           Number(value.cem2_Stwt)) *
              //         100)
              //     : (diffPerCem2 = 0);

              //   Number(value.cem3_Atwt) !== 0
              //     ? (diffPerCem3 =
              //         ((Number(value.cem3_Stwt) - Number(value.cem3_Atwt)) /
              //           Number(value.cem3_Stwt)) *
              //         100)
              //     : (diffPerCem3 = 0);

              //   Number(value.cem4_Atwt) !== 0
              //     ? (diffPerCem4 =
              //         ((Number(value.cem4_Stwt) - Number(value.cem4_Atwt)) /
              //           Number(value.cem4_Stwt)) *
              //         100)
              //     : (diffPerCem4 = 0);

              //   Number(value.cem5_Atwt) !== 0
              //     ? (diffPerCem5 =
              //         ((Number(value.cem5_Stwt) - Number(value.cem5_Atwt)) /
              //           Number(value.cem5_Stwt)) *
              //         100)
              //     : (diffPerCem5 = 0);

              //   Number(value.wtr1_Atwt) !== 0
              //     ? (diffPerWtr1 =
              //         ((Number(value.wtr1_Stwt) - Number(value.wtr1_Atwt)) /
              //           Number(value.wtr1_Stwt)) *
              //         100)
              //     : (diffPerWtr1 = 0);

              //   Number(value.wtr2_Atwt) !== 0
              //     ? (diffPerWtr2 =
              //         ((Number(value.wtr2_Stwt) - Number(value.wtr2_Atwt)) /
              //           Number(value.wtr2_Stwt)) *
              //         100)
              //     : (diffPerWtr2 = 0);

              //   Number(value.wtr3_Atwt) !== 0
              //     ? (diffPerWtr3 =
              //         ((Number(value.wtr3_Stwt) - Number(value.wtr3_Atwt)) /
              //           Number(value.wtr3_Stwt)) *
              //         100)
              //     : (diffPerWtr3 = 0);

              //   Number(value.adm1_Atwt) !== 0
              //     ? (diffPerAdm1 =
              //         ((Number(value.adm1_Stwt) - Number(value.adm1_Atwt)) /
              //           Number(value.adm1_Stwt)) *
              //         100)
              //     : (diffPerAdm1 = 0);

              //   Number(value.adm2_Atwt) !== 0
              //     ? (diffPerAdm2 =
              //         ((Number(value.adm2_Stwt) - Number(value.adm2_Atwt)) /
              //           Number(value.adm2_Stwt)) *
              //         100)
              //     : (diffPerAdm2 = 0);
              //   Number(value.adm3_Atwt) !== 0
              //     ? (diffPerAdm3 =
              //         ((Number(value.adm3_Stwt) - Number(value.adm3_Atwt)) /
              //           Number(value.adm3_Stwt)) *
              //         100)
              //     : (diffPerAdm3 = 0);
              //   Number(value.adm4_Atwt) !== 0
              //     ? (diffPerAdm4 =
              //         ((Number(value.adm4_Stwt) - Number(value.adm4_Atwt)) /
              //           Number(value.adm4_Stwt)) *
              //         100)
              //     : (diffPerAdm4 = 0);
              //   Number(value.sil_Atwt) !== 0
              //     ? (diffPerSil =
              //         ((Number(value.sil_Stwt) - Number(value.sil_Atwt)) /
              //           Number(value.sil_Stwt)) *
              //         100)
              //     : (diffPerSil = 0);

              //   newPage.drawText(diffPerAgg1.toFixed(2), {
              //     x: aggMoiX1,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAgg2.toFixed(2), {
              //     x: aggMoiX2,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAgg3.toFixed(2), {
              //     x: aggMoiX3,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAgg4.toFixed(2), {
              //     x: aggMoiX4,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAgg5.toFixed(2), {
              //     x: aggMoiX5,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAgg6.toFixed(2), {
              //     x: aggMoiX6,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerCem1.toFixed(2), {
              //     x: cemCorX1,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerCem2.toFixed(2), {
              //     x: cemCorX2,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerCem3.toFixed(2), {
              //     x: cemCorX3,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerCem4.toFixed(2), {
              //     x: cemCorX4 - 2,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerCem5.toFixed(2), {
              //     x: cemCorX5,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerWtr1.toFixed(2), {
              //     x: watCorX1,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerWtr2.toFixed(2), {
              //     x: watCorX2 - 2,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerWtr3.toFixed(2), {
              //     x: watCorX3 - 5,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAdm1.toFixed(2), {
              //     x: admCorX1,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAdm2.toFixed(2), {
              //     x: admCorX2,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAdm3.toFixed(2), {
              //     x: admCorX3,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerAdm4.toFixed(2), {
              //     x: admCorX4,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });
              //   newPage.drawText(diffPerSil.toFixed(2), {
              //     x: silCorX1,
              //     y: additionalRowY3 - 20,
              //     font,
              //     size: fontSize,
              //   });

              //   // newPage.drawText(
              //   //   "Difference between Total Set Weight and Total Actual Weight in %",
              //   //   {
              //   //     x: additionalRowX1 - 3,
              //   //     y: additionalRowY3 - 3,
              //   //     font,
              //   //     size: 10,
              //   //   }
              //   // );

              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY3 - 10 },
              //     end: { x: silCorX1 + 20, y: additionalRowY3 - 10 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY3 - 25 },
              //     end: { x: silCorX1 + 20, y: additionalRowY3 - 25 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 23, y: additionalRowY3 - 10 },
              //     end: { x: 23, y: additionalRowY3 - 25 },
              //     thickness: 1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 189, y: additionalRowY3 - 25 },
              //     end: { x: 189, y: additionalRowY3 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 330, y: additionalRowY3 - 25 },
              //     end: { x: 330, y: additionalRowY3 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 410, y: additionalRowY3 - 25 },
              //     end: { x: 410, y: additionalRowY3 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 530, y: additionalRowY3 - 25 },
              //     end: { x: 530, y: additionalRowY3 - 10 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              //   newPage.drawLine({
              //     start: { x: 562, y: additionalRowY3 - 10 },
              //     end: { x: 562, y: additionalRowY3 - 25 },
              //     thickness: 0.1,
              //     color: rgb(0.5, 0.5, 0.5),
              //     opacity: 0.75,
              //   });
              // }
            }
          }

          page.drawLine({
            start: { x: 23, y: 629 },
            end: { x: 562, y: 629 },
            thickness: 1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 23, y: 646 },
            end: { x: 562, y: 646 },
            thickness: 1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 23, y: 646 },
            end: { x: 23, y: rowY + 13 },
            thickness: 1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 189, y: rowY + 13 },
            end: { x: 189, y: 645 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 330, y: rowY + 13 },
            end: { x: 330, y: 645 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 410, y: rowY + 13 },
            end: { x: 410, y: 645 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 530, y: rowY + 13 },
            end: { x: 530, y: 645 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
          page.drawLine({
            start: { x: 562, y: 646 },
            end: { x: 562, y: rowY + 13 },
            thickness: 0.1,
            color: rgb(0.5, 0.5, 0.5),
            opacity: 0.75,
          });
        }
        // page.drawText("Additional Data", {
        //   x: aggStX1 + 100,
        //   y: lastRowY,
        //   font,
        //   size: fontSize,
        // });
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
