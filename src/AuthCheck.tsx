import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const AuthCheck = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/");
        return;
      }

      try {
        const decoded: any = jwtDecode(token);

        const currentTime = Date.now() / 1000;

        if (decoded.exp < currentTime) {
          localStorage.removeItem("token");
          navigate("/");
        }
      } catch {
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    checkToken();

    const interval = setInterval(checkToken, 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  return null;
};

export default AuthCheck;