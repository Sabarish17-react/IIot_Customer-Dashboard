import { useEffect, useRef } from "react";

function AutoLogout({ timeout = 600000, handleLogOut }) {
  // 10 minutes = 600000 ms
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => handleLogoutWithApi(), timeout);
  };

  const handleLogoutWithApi = () => {
    handleLogOut();
  };

  useEffect(() => {
    // Add event listeners to track user activity
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keypress", resetTimer);
    window.addEventListener("click", resetTimer);

    // Start the timer when the component mounts
    resetTimer();

    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keypress", resetTimer);
      window.removeEventListener("click", resetTimer);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return null;
}

export default AutoLogout;
