// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { setIdle } from "../App/Features/SignInSlice";
// import { logoutUser } from "../App/Login/LoginSlice";
// import dayjs from "dayjs";

// const ACTIVITY_TIMEOUT_SECONDS = 600; // Timeout for idle detection (in seconds)
// const RESET_IDLE_TIME_SECONDS = 60;
// const EXPIRATION_TIME_MINUTES = 10; // Updated expiration time (in minutes)

// const ActivityTracker = () => {
//   const [idleTimer, setIdleTimer] = useState(null);
//   const dispatch = useDispatch();

//   const uid = useSelector((state) => state.auth.userId);
//   const uname = useSelector((state) => state.auth.userName);

//   const handleUserActivity = () => {
//     resetIdleTimer();
//     dispatch(setIdle(false));
//   };

//   const handleIdleTimeout = () => {
//     dispatch(setIdle(true));
//     dispatch(logoutUser());
//   };

//   const resetIdleTimer = () => {
//     clearTimeout(idleTimer);
//     const newIdleTimer = setTimeout(
//       handleIdleTimeout,
//       RESET_IDLE_TIME_SECONDS * 1000
//     );
//     setIdleTimer(newIdleTimer);
//   };

//   const setCookies = () => {
//     const tok = `${uname}-${uid}`;
//     const now = dayjs();
//     const expirationDate = now.add(EXPIRATION_TIME_MINUTES, "minute").toDate();

//     // Store the current timestamp as an additional field in the cookie
//     const updatedCookieValue = `${tok}|${now.valueOf()}`;

//     // Set the cookie with the updated value and expiration time
//     document.cookie = `token2=${updatedCookieValue}; expires=${expirationDate}; path=/`;
//   };

//   useEffect(() => {
//     let activityTimer = null;

//     const resetActivityTimer = () => {
//       clearTimeout(activityTimer);
//       activityTimer = setTimeout(
//         handleIdleTimeout,
//         ACTIVITY_TIMEOUT_SECONDS * 1000
//       );
//     };

//     const handleDocumentEvent = () => {
//       handleUserActivity();
//       resetActivityTimer();
//       setCookies(); // Update the cookie value and expiration time
//     };

//     document.addEventListener("click", handleDocumentEvent);
//     document.addEventListener("keypress", handleDocumentEvent);
//     document.addEventListener("mousedown", handleDocumentEvent);
//     document.addEventListener("mousemove", handleDocumentEvent);
//     document.addEventListener("scroll", handleDocumentEvent);
//     document.addEventListener("touchstart", handleDocumentEvent);

//     resetActivityTimer();

//     return () => {
//       clearTimeout(activityTimer);
//       document.removeEventListener("click", handleDocumentEvent);
//       document.removeEventListener("keypress", handleDocumentEvent);
//       document.removeEventListener("mousedown", handleDocumentEvent);
//       document.removeEventListener("mousemove", handleDocumentEvent);
//       document.removeEventListener("scroll", handleDocumentEvent);
//       document.removeEventListener("touchstart", handleDocumentEvent);
//     };
//   }, [dispatch, uname, uid]);

//   return null;
// };

// export default ActivityTracker;
