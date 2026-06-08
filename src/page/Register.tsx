import { useEffect, useState } from "react";
import API_URL from "../services/api";
import { useNavigate } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import "../css/Login.css";
import { InputIcon } from "primereact/inputicon";
import { IconField } from "primereact/iconfield";
import { ProgressSpinner } from "primereact/progressspinner";

function Register() {
  useEffect(() => {
    setRegisterData({
      userName: "",
      userEmail: "",
      password: "",
    });
  }, []);

  const navigate = useNavigate();

  const toast = useRef<any>(null);
  const [loading, setLoading] = useState(false);

  const [registerData, setRegisterData] = useState({
    userName: "",
    userEmail: "",
    password: "",
  });

  const registerUser = async () => {
    try {
      // Validation
      setLoading(true);
      if (
        !registerData.userName ||
        !registerData.userEmail ||
        !registerData.password
      ) {
        toast.current.show({
          severity: "warn",
          summary: "Warning",
          detail: "All fields required",
          life: 3000,
        });

        return;
      }

      const response = await fetch(`${API_URL}/Auth/register`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(registerData),
      });

      const data = await response.text();

      toast.current.show({
        severity: "success",
        summary: "Success",
        detail: "Register Successfully",
        life: 3000,
      });

      setTimeout(() => {
        setLoading(false);
        navigate("/");
      }, 1000);

      setRegisterData({
        userName: "",
        userEmail: "",
        password: "",
      });
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Register Failed",
        life: 3000,
      });
    }
  };

  return (
    <div className="flex justify-content-center mt-5">
      <Toast ref={toast} />

      {loading && (
        <div className="loader-overlay">
          <ProgressSpinner />
        </div>
      )}

      <div className="card p-5 pb-1 pt-1 shadow-4 w-25 RegisterCard">
        <h2 className="text-center">Register</h2>

        <div className="field">
          <label>User Name</label>

          <IconField iconPosition="left">
            <InputIcon className="pi pi-user" />

            <InputText
              className="w-full"
              placeholder="Ex: Kavinesh R"
              value={registerData.userName}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  userName: e.target.value,
                })
              }
            />
          </IconField>
        </div>

        <div className="field mt-3">
          <label>Email</label>

          <IconField iconPosition="left">
            <InputIcon className="pi pi-envelope" />

            <InputText
              className="w-full"
              placeholder="Ex: abc@gmail.com"
              value={registerData.userEmail}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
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
              placeholder="Ex: *******"
              inputClassName="w-full"
              feedback={false}
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  password: e.target.value,
                })
              }
            />
          </span>
        </div>

        <Button
          label="Register"
          className="w-full mt-4"
          onClick={registerUser}
        />

        <p
          className="mt-3"
          style={{ display: "flex", justifyContent: "center" }}
        >
          Already Registered ?
          <span
            style={{
              color: "blue",
              cursor: "pointer",
              marginLeft: "5px",
            }}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
