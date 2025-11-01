import React from "react";
import { Navigate, useLocation } from "react-router-dom";

import { getCustCode } from "../../Utilities/Common";

const PrivateRoute = ({ children }) => {
  const location = useLocation();
  return getCustCode() ? (
    children
  ) : (
    <Navigate to="/" state={{ from: location }} />
  );
};

export default PrivateRoute;
