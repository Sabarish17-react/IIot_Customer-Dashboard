import { createContext } from "react";

const Context = createContext({
  loadPDF: () => {},
  pdfUrlCh: null,
  setPdfUrlCh: null,
});

export default Context;
