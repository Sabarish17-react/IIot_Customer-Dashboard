export const setUserSession = (cust_code) => {
  sessionStorage.setItem("cust_code", cust_code);
};

export const setUserNameSession = (uname) => {
  sessionStorage.setItem("uname", uname);
};
export const setrp1Acess = (rp1) => {
  sessionStorage.setItem("rp1", rp1);
};

export const setrp2Acess = (rp2) => {
  sessionStorage.setItem("rp2", rp2);
};

export const setrp3Acess = (rp3) => {
  sessionStorage.setItem("rp3", rp3);
};

export const setrp4Acess = (rp4) => {
  sessionStorage.setItem("rp4", rp4);
};

export const setrp5Acess = (rp5) => {
  sessionStorage.setItem("rp5", rp5);
};

export const setrp6Acess = (rp6) => {
  sessionStorage.setItem("rp6", rp6);
};

export const setrp7Acess = (rp7) => {
  sessionStorage.setItem("rp7", rp7);
};

export const setrp8Acess = (rp8) => {
  sessionStorage.setItem("rp8", rp8);
};

export const setrp9Acess = (rp9) => {
  sessionStorage.setItem("rp9", rp9);
};

export const setrp10Acess = (rp10) => {
  sessionStorage.setItem("rp10", rp10);
};

export const setrp11Acess = (rp11) => {
  sessionStorage.setItem("rp11", rp11);
};

export const setrp12Acess = (rp12) => {
  sessionStorage.setItem("rp12", rp12);
};

export const setrp13Acess = (rp13) => {
  sessionStorage.setItem("rp13", rp13);
};

export const setrp14Acess = (rp14) => {
  sessionStorage.setItem("rp14", rp14);
};

export const setrp15Acess = (rp15) => {
  sessionStorage.setItem("rp15", rp15);
};

export const setrp16Acess = (rp16) => {
  sessionStorage.setItem("rp16", rp16);
  console.log("rp16 set to:", rp16);
};

export const setrp17Acess = (rp17) => {
  sessionStorage.setItem("rp17", rp17);
};

export const setLogoAccess = (logo) => {
  sessionStorage.setItem("logo", logo);
};

export const setCustomerNameSession = (custname) => {
  sessionStorage.setItem("custname", custname);
};

export const setCustomerFcodeSession = (custFname) => {
  sessionStorage.setItem("custFname", custFname);
};

export const setLogInfoSeesion = (logInfo) => {
  sessionStorage.setItem("logInfo", logInfo);
};

export const setMachineDBSeesion = (macDb) => {
  sessionStorage.setItem("macDb", macDb);
};

export const setIIotDefectSeesion = (IIotDef) => {
  sessionStorage.setItem("IIotDef", IIotDef);
};

export const setCustFollowupSeesion = (custFollow) => {
  sessionStorage.setItem("custFollow", custFollow);
};

export const getCustCode = () => {
  const cust_code = sessionStorage.getItem("cust_code");
  if (cust_code) return cust_code;
  else return null;
};

export const getcustFname = () => {
  const custFname = sessionStorage.getItem("custFname");

  if (custFname) return custFname;
  else return null;
};

export const getUname = () => {
  const uname = sessionStorage.getItem("uname");

  if (uname) return uname;
  else return null;
};
export const getcustname = () => {
  const custname = sessionStorage.getItem("custname");

  if (custname) return custname;
  else return null;
};

export const getrp1Acess = () => {
  const rp1 = sessionStorage.getItem("rp1");

  return rp1;
};

export const getrp2Acess = () => {
  const rp2 = sessionStorage.getItem("rp2");

  return rp2;
};

export const getrp3Acess = () => {
  const rp3 = sessionStorage.getItem("rp3");

  return rp3;
};

export const getrp4Acess = () => {
  const rp4 = sessionStorage.getItem("rp4");

  return rp4;
};

export const getrp5Acess = () => {
  const rp5 = sessionStorage.getItem("rp5");

  return rp5;
};

export const getrp6Acess = () => {
  const rp6 = sessionStorage.getItem("rp6");

  return rp6;
};

export const getrp7Acess = () => {
  const rp7 = sessionStorage.getItem("rp7");

  return rp7;
};

export const getrp8Acess = () => {
  const rp8 = sessionStorage.getItem("rp8");

  return rp8;
};

export const getrp9Acess = () => {
  const rp9 = sessionStorage.getItem("rp9");

  return rp9;
};

export const getrp10Acess = () => {
  const rp10 = sessionStorage.getItem("rp10");

  return rp10;
};

export const getrp11Acess = () => {
  const rp11 = sessionStorage.getItem("rp11");

  return rp11;
};

export const getrp12Acess = () => {
  const rp12 = sessionStorage.getItem("rp12");

  return rp12;
};

export const getrp13Acess = () => {
  const rp13 = sessionStorage.getItem("rp13");

  return rp13;
};

export const getrp14Acess = () => {
  const rp14 = sessionStorage.getItem("rp14");

  return rp14;
};

export const getrp15Acess = () => {
  const rp15 = sessionStorage.getItem("rp15");

  return rp15;
};

export const getrp16Acess = () => {
  const rp16 = sessionStorage.getItem("rp16");

  return rp16;
};

export const getrp17Acess = () => {
  const rp17 = sessionStorage.getItem("rp17");

  return rp17;
};
export const getlogoAcess = () => {
  const logo = sessionStorage.getItem("logo");
  return logo;
};
export const getLogInfoAcess = () => {
  const logInfo = sessionStorage.getItem("logInfo");
  return logInfo;
};
export const getMachineDBAcess = () => {
  const macDb = sessionStorage.getItem("macDb");
  return macDb;
};
export const getIIotDefAcess = () => {
  const IIotDef = sessionStorage.getItem("IIotDef");
  return IIotDef;
};

export const getCustFollowAcess = () => {
  const custFollow = sessionStorage.getItem("custFollow");
  return custFollow;
};

export const removeUserSession = () => {
  sessionStorage.removeItem("cust_code");
  sessionStorage.removeItem("uname");
  sessionStorage.removeItem("custname");
  sessionStorage.removeItem("custFname");
  sessionStorage.removeItem("logo");
  sessionStorage.removeItem("macDb");
  sessionStorage.clear();
  localStorage.clear();
  sessionStorage.clear("uname");
  localStorage.clear("uname");
  localStorage.removeItem("selectedModel");
  localStorage.clear("logo");
  localStorage.clear("macDb");
};
