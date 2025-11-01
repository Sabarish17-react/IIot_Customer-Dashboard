export const setCustCodeSession = (custCode) => {
  sessionStorage.setItem("Batch_cCode", custCode);
};

export const setEmployeeNumSession = (emp_no) => {
  sessionStorage.setItem("Batch_no", emp_no);
};

export const getCustCodeSession = () => {
  const custCode = sessionStorage.getItem("Batch_cCode");
  if (custCode) return custCode;
  else return null;
};

export const removeUserSessionBP = () => {
  sessionStorage.removeItem("Batch_cCode");
  sessionStorage.removeItem("Batch_no");
  sessionStorage.clear();
};
