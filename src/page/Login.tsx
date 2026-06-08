import { useState, useRef } from "react";
import API_URL from "../services/api";
import { useNavigate } from "react-router-dom";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import "../css/Login.css";
import "primeicons/primeicons.css";
import { ProgressSpinner } from "primereact/progressspinner";

function Login() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const toast = useRef<any>(null);

  const [loginData, setLoginData] = useState({
    userEmail: "",
    password: "",
  });

  const loginUser = async () => {
    try {
      setLoading(true);
      if (!loginData.userEmail || !loginData.password) {
        toast.current.show({
          severity: "warn",
          summary: "Warning",
          detail: "All fields required",
          life: 3000,
        });
        setLoading(false);
        return;
      }

      const response = await fetch(`${API_URL}/Auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);

        toast.current.show({
          severity: "success",
          summary: "Success",
          detail: "Login Success",
          life: 3000,
        });

        setLoginData({
          userEmail: "",
          password: "",
        });

        setTimeout(() => {
          navigate("/userlist");
        }, 1000);
      } else {
        toast.current.show({
          severity: "error",
          summary: "error",
          detail: "Unauthorized User",
          life: 3000,
        });

        setLoading(false);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-content-center mt-7">
      <Toast ref={toast} />

      {loading && (
        <div className="loader-overlay">
          <ProgressSpinner />
        </div>
      )}

      <div className="card p-5 shadow-4 w-25 LoginCard">
        <h2 className="text-center">Login</h2>

        <div className="field">
          <label>Email</label>

          <IconField iconPosition="left">
            <InputIcon className="pi pi-envelope" />

            <InputText
              className="w-full"
              placeholder="abc@gmail.com"
              value={loginData.userEmail}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  userEmail: e.target.value,
                })
              }
            />
          </IconField>
        </div>
        <div className="field mt-3">
          <label>Password</label>

          <span className="p-input-icon-left w-full">
            <i className="pi pi-lock" />

            <Password
              className="w-full"
              inputClassName="w-full"
              placeholder="*******"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                })
              }
              toggleMask
              feedback={false}
            />
          </span>
        </div>

        <Button label="Login" className="w-full mt-4" onClick={loginUser} />

        <p
          className="mt-3"
          style={{ display: "flex", justifyContent: "center" }}
        >
          You have not Register ?
          <span
            style={{ color: "blue", cursor: "pointer", marginLeft: "5px" }}
            //onClick={() => navigate("/userlist")}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
