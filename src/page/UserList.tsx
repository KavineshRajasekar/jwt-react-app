import { useEffect, useRef, useState } from "react";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { RadioButton } from "primereact/radiobutton";
import {
  allowAddress,
  allowOnlyLetters,
  allowOnlyNumbers,
  isValidEmail,
} from "../utils/validation";
import API_URL from "../services/api";
import "../css/Login.css";
import { Toast } from "primereact/toast";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { ProgressSpinner } from "primereact/progressspinner";
import { useNavigate } from "react-router-dom";

function UserList() {
  // ================= PAGE LOAD =================
  useEffect(() => {
    GetGeneralUser();
    SetIsEditAble(false);
  }, []);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const toast = useRef<any>(null);
  const [errors, setErrors] = useState<any>({});

  const [IsModelShow, SetIsModelShow] = useState(false);
  const [IsEditAble, SetIsEditAble] = useState(false);

  const [users, setUsers] = useState<any[]>([]);
  // ================= GET USER LIST =================

  const GetGeneralUser = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/GeneralUser/GetGeneralUser`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();

      console.log(result);
      if (result.status) {
        setUsers(result.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ================= DYNAMIC FORM =================

  const [userForms, setUserForms] = useState([
    {
      GeneralUserId: 0,
      GeneralUserName: "",
      GeneralUserGender: 0,
      GeneralUserPhoneNo: "",
      GeneralUserEmail: "",
      GeneralUserAddress: "",
      GeneralUserCountry: 0,
      GeneralUserSkill: "",
    },
  ]);

  // ================= ADD FORM =================

  const addNewForm = () => {
    setUserForms([
      ...userForms,
      {
        GeneralUserId: 0,
        GeneralUserName: "",
        GeneralUserGender: 0,
        GeneralUserPhoneNo: "",
        GeneralUserEmail: "",
        GeneralUserAddress: "",
        GeneralUserCountry: 0,
        GeneralUserSkill: "",
      },
    ]);
  };

  // ================= REMOVE FORM =================

  const removeForm = (removeIndex: number) => {
    if (userForms.length === 1) {
      return;
    }

    const updatedForms = userForms.filter((_, index) => index !== removeIndex);
    setUserForms(updatedForms);
  };

  // ================= HANDLE CHANGE =================

  const handleInputChange = (index: number, field: string, value: string) => {
    const updatedForms = [...userForms];

    updatedForms[index] = {
      ...updatedForms[index],
      [field]: value,
    };

    setUserForms(updatedForms);
  };

  const validateForm = () => {
    let newErrors: any = {};

    userForms.forEach((item, index) => {
      if (!item.GeneralUserName) {
        newErrors[`GeneralUserName${index}`] = "User Name is required";
      }

      if (!item.GeneralUserGender) {
        newErrors[`GeneralUserGender${index}`] = "Gender is required";
      }

      if (!item.GeneralUserPhoneNo) {
        newErrors[`GeneralUserPhoneNo${index}`] = "Phone Number is required";
      }

      if (!item.GeneralUserEmail) {
        newErrors[`GeneralUserEmail${index}`] = "Email is required";
      } else if (!isValidEmail(item.GeneralUserEmail)) {
        newErrors[`GeneralUserEmail${index}`] = "Email is not valid";
      }

      if (!item.GeneralUserCountry) {
        newErrors[`GeneralUserCountry${index}`] = "Country is required";
      }

      if (!item.GeneralUserSkill) {
        newErrors[`GeneralUserSkill${index}`] = "Skill is required";
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const InsertGeneralUser = async () => {
    try {
      if (!validateForm()) {
        return;
      }

      // API URL
      const apiUrl = !IsEditAble
        ? `${API_URL}/GeneralUser/InsertGeneralUser`
        : `${API_URL}/GeneralUser/UpdateGeneralUser`;

      // METHOD
      const method = !IsEditAble ? "POST" : "PUT";

      // TOKEN
      const token = localStorage.getItem("token");

      const response = await fetch(apiUrl, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(IsEditAble ? userForms[0] : userForms),
      });

      const data = await response.json();

      if (response.ok) {
        toast.current.show({
          severity: "success",
          summary: "Success",
          detail: data.message,
          life: 3000,
        });

        SetIsModelShow(false);

        SetIsEditAble(false);

        setUserForms([
          {
            GeneralUserId: 0,
            GeneralUserName: "",
            GeneralUserGender: 0,
            GeneralUserPhoneNo: "",
            GeneralUserEmail: "",
            GeneralUserAddress: "",
            GeneralUserCountry: 0,
            GeneralUserSkill: "",
          },
        ]);

        setErrors({});

        GetGeneralUser();
      } else {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: data.message,
          life: 3000,
        });
      }
    } catch (error) {
      console.log(error);

      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Something went wrong",
        life: 3000,
      });
    }
  };

  const editUser = async (id: number) => {
    try {
      console.log("Edit Id :", id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/GeneralUser/NotNullGetGeneralUser?GeneralUserId=${id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const result = await response.json();

      console.log(result);

      if (result.status) {
        setUserForms([
          {
            GeneralUserId: result.data.generalUserId,
            GeneralUserName: result.data.generalUserName,
            GeneralUserGender: result.data.generalUserGender,
            GeneralUserPhoneNo: result.data.generalUserPhoneNo,
            GeneralUserEmail: result.data.generalUserEmail,
            GeneralUserAddress: result.data.generalUserAddress,
            GeneralUserCountry: result.data.generalUserCountry,
            GeneralUserSkill: result.data.generalUserSkill,
          },
        ]);
        setErrors({});
        SetIsEditAble(true);
        SetIsModelShow(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = (id: number) => {
    confirmDialog({
      message: "Are you sure you want to delete this user?",
      header: "Delete Confirmation",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",

      accept: async () => {
        try {
          const token = localStorage.getItem("token");

          const response = await fetch(
            `${API_URL}/GeneralUser/DeleteGeneralUser?GeneralUserId=${id}`,
            {
              method: "DELETE",

              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          const data = await response.json();

          if (response.ok) {
            toast.current.show({
              severity: "success",
              summary: "Success",
              detail: data.message,
              life: 3000,
            });

            GetGeneralUser();
          } else {
            toast.current.show({
              severity: "error",
              summary: "Error",
              detail: data.message,
              life: 3000,
            });
          }
        } catch (error) {
          console.log(error);

          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "Something went wrong",
            life: 3000,
          });
        }
      },

      reject: () => {
        toast.current.show({
          severity: "warn",
          summary: "Cancelled",
          detail: "Delete Cancelled",
          life: 3000,
        });
      },
    });
  };

  return (
    <div className="flex justify-content-center mt-4">
      <Toast ref={toast} />
      <ConfirmDialog />

      {loading && (
        <div className="loader-overlay">
          <ProgressSpinner />
        </div>
      )}

      <div className="card w-full">
        <div className="card">
          <div
            className="flex align-items-center mb-3"
            style={{ position: "relative" }}
          >
            <h2
              className="m-0"
              style={{
                fontFamily: "cursive",
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              User Details
            </h2>

            <div className="flex align-items-center gap-2 ml-auto">
              <Button
                className="AddButton"
                label="Create User"
                style={{
                  backgroundColor: "#5b90da",
                  border: "#5b90da",
                  color: "white",
                }}
                onClick={() => {
                  SetIsEditAble(false);
                  SetIsModelShow(true);
                  setErrors({});
                }}
              />

              <Button
                icon="pi pi-sign-out"
                severity="danger"
                rounded
                outlined
                tooltip="Logout"
                tooltipOptions={{ position: "top" }}
                onClick={() => {
                  confirmDialog({
                    message: "Are you sure you want to logout?",
                    header: "Logout Confirmation",
                    icon: "pi pi-exclamation-triangle",
                    accept: () => {
                      localStorage.removeItem("token");
                      navigate("/");
                    },
                  });
                }}
              />
            </div>
          </div>

          <DataTable
            value={users}
            paginator
            rows={5}
            stripedRows
            showGridlines
            responsiveLayout="scroll"
            rowsPerPageOptions={[5, 10, 25, 50]}
            paginatorTemplate="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink RowsPerPageDropdown"
            currentPageReportTemplate="Show Record {first} to {last} of {totalRecords}"
            // paginatorLeft={paginatorLeft}
            // paginatorRight={paginatorRight}
          >
            <Column field="generalUserId" header="SNo" />
            <Column sortable field="generalUserName" header="User Name" />
            <Column sortable field="generalUserEmail" header="Email" />
            <Column sortable field="generalUserPhoneNo" header="Ph Number" />
            <Column sortable 
              field="generalUserCountry"
              header="Country"
              body={(rowData) =>
                rowData.generalUserCountry === 1
                  ? "India"
                  : rowData.generalUserCountry === 2
                    ? "USA"
                    : "Canada"
              }
            />
            <Column sortable 
              field="generalUserGender"
              header="Gender"
              body={(rowData) =>
                rowData.generalUserGender === 1
                  ? "Male"
                  : rowData.generalUserGender === 2
                    ? "Female"
                    : "Others"
              }
            />
            <Column sortable field="generalUserSkill" header="Skill" />
            <Column sortable field="generalUserAddress" header="Address" />
            <Column
              header="Action"
              body={(rowData) => (
                <div className="flex gap-3">
                  <i
                    className="pi pi-pencil"
                    style={{
                      cursor: "pointer",
                      color: "green",
                      fontSize: "1.2rem",
                    }}
                    onClick={() => editUser(rowData.generalUserId)}
                  ></i>

                  <i
                    className="pi pi-trash"
                    style={{
                      cursor: "pointer",
                      color: "red",
                      fontSize: "1.2rem",
                    }}
                    onClick={() => deleteUser(rowData.generalUserId)}
                  ></i>
                </div>
              )}
            />
          </DataTable>
        </div>
      </div>

      <Dialog
        className="UserModel"
        header={IsEditAble ? "Edit User Details" : "Add User Details"}
        visible={IsModelShow}
        style={{ width: "70vw" }}
        onHide={() => SetIsModelShow(false)}
        closable={false}
        pt={{
          header: {
            style: {
              borderBottom: "1px solid #dcdcdc",
              paddingBottom: "15px",
            },
          },

          content: {
            style: {
              paddingTop: "20px",
              paddingBottom: "20px",
            },
          },

          footer: {
            style: {
              borderTop: "1px solid #dcdcdc",
              paddingTop: "10px",
              paddingBottom: "10px",
            },
          },
        }}
        footer={
          <div className="flex justify-content-center gap-3">
            <Button
              label={IsEditAble ? "Update" : "Save"}
              severity="success"
              onClick={InsertGeneralUser}
              style={{
                background: IsEditAble ? "rgb(38 92 168)" : "rgb(74 232 29)",
              }}
            />
            <Button
              label="Close"
              severity="secondary"
              onClick={() => {
                SetIsModelShow(false);
                SetIsEditAble(false);
                setUserForms([
                  {
                    GeneralUserId: 0,
                    GeneralUserName: "",
                    GeneralUserGender: 0,
                    GeneralUserPhoneNo: "",
                    GeneralUserEmail: "",
                    GeneralUserAddress: "",
                    GeneralUserCountry: 0,
                    GeneralUserSkill: "",
                  },
                ]);
              }}
            />
          </div>
        }
        icons={
          !IsEditAble ? (
            <Button
              icon="pi pi-user-plus"
              rounded
              outlined
              severity="success"
              onClick={addNewForm}
              style={{ width: "30px", height: "30px" }}
            />
          ) : null
        }
      >
        {userForms.map((item, index) => (
          <div className="grid mt-1" key={index}>
            {/* HEADER */}

            <div
              className="col-12"
              style={{
                marginTop: index === 0 ? "-33px" : "",
                marginBottom: "-18px",
              }}
            >
              {!IsEditAble && (
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    fontFamily: "cursive",
                    textShadow: "6px 2px 6px rgb(0 0 0 / 22%)",
                  }}
                >
                  User Name {index + 1}
                </h3>
              )}
            </div>

            {/* USER NAME */}

            <div className="col-4">
              <label>
                User Name <span className="RequiredLable">*</span>
              </label>

              <InputText
                value={item.GeneralUserName}
                placeholder="Ex: Kavinesh Rajasekar"
                className={`w-full mt-2 ${
                  errors[`GeneralUserName${index}`] ? "p-invalid" : ""
                }`}
                onChange={(e) =>
                  handleInputChange(
                    index,
                    "GeneralUserName",
                    allowOnlyLetters(e.target.value),
                  )
                }
              />

              <small className="p-error">
                {errors[`GeneralUserName${index}`]}
              </small>
            </div>

            {/* GENDER */}

            <div className="col-4">
              <label>
                Gender <span className="RequiredLable">*</span>
              </label>

              <div className="flex gap-2 mt-4">
                <div className="flex align-items-center">
                  <RadioButton
                    inputId={`male-${index}`}
                    name={`gender-${index}`}
                    value={1}
                    checked={item.GeneralUserGender === 1}
                    onChange={(e) =>
                      handleInputChange(index, "GeneralUserGender", e.value)
                    }
                  />

                  <label htmlFor={`male-${index}`} className="ml-2">
                    Male
                  </label>
                </div>

                <div className="flex align-items-center">
                  <RadioButton
                    inputId={`female-${index}`}
                    name={`gender-${index}`}
                    value={2}
                    checked={item.GeneralUserGender === 2}
                    onChange={(e) =>
                      handleInputChange(index, "GeneralUserGender", e.value)
                    }
                  />

                  <label htmlFor={`female-${index}`} className="ml-2">
                    Female
                  </label>
                </div>

                <div className="flex align-items-center">
                  <RadioButton
                    inputId={`others-${index}`}
                    name={`gender-${index}`}
                    value={3}
                    checked={item.GeneralUserGender === 3}
                    onChange={(e) =>
                      handleInputChange(index, "GeneralUserGender", e.value)
                    }
                  />

                  <label htmlFor={`others-${index}`} className="ml-2">
                    Others
                  </label>
                </div>
              </div>

              <small className="p-error">
                {errors[`GeneralUserGender${index}`]}
              </small>
            </div>

            {/* PHONE */}

            <div className="col-4">
              <label>
                PhoneNo <span className="RequiredLable">*</span>
              </label>

              <InputText
                value={item.GeneralUserPhoneNo}
                placeholder="Ex: 987****123"
                className={`w-full mt-2 ${
                  errors[`GeneralUserPhoneNo${index}`] ? "p-invalid" : ""
                }`}
                onChange={(e) =>
                  handleInputChange(
                    index,
                    "GeneralUserPhoneNo",
                    allowOnlyNumbers(e.target.value, 10),
                  )
                }
              />

              <small className="p-error">
                {errors[`GeneralUserPhoneNo${index}`]}
              </small>
            </div>

            {/* EMAIL */}

            <div className="col-4">
              <label>
                Email <span className="RequiredLable">*</span>
              </label>

              <InputText
                value={item.GeneralUserEmail}
                placeholder="Ex: abc@gmail.com"
                className={`w-full mt-2 ${
                  errors[`GeneralUserEmail${index}`] ? "p-invalid" : ""
                }`}
                onChange={(e) => {
                  const value = e.target.value;

                  handleInputChange(index, "GeneralUserEmail", value);

                  if (value && !isValidEmail(value)) {
                    setErrors((prev: any) => ({
                      ...prev,
                      [`GeneralUserEmail${index}`]: "Email is not valid",
                    }));
                  } else {
                    setErrors((prev: any) => {
                      const updated = { ...prev };
                      delete updated[`GeneralUserEmail${index}`];
                      return updated;
                    });
                  }
                }}
              />

              {errors[`GeneralUserEmail${index}`] && (
                <small className="p-error">
                  {errors[`GeneralUserEmail${index}`]}
                </small>
              )}
            </div>

            {/* ADDRESS */}

            <div className="col-4">
              <label>Address</label>

              <InputTextarea
                value={item.GeneralUserAddress}
                rows={1}
                placeholder="Ex: 123 - ABC Street Athani"
                className="w-full mt-2"
                onChange={(e) =>
                  handleInputChange(
                    index,
                    "GeneralUserAddress",
                    allowAddress(e.target.value, 50),
                  )
                }
              />
            </div>

            {/* COUNTRY */}

            <div className="col-4">
              <label>
                Country <span className="RequiredLable">*</span>
              </label>

              <Dropdown
                placeholder="--Select--"
                className={`w-full mt-2 ${
                  errors[`GeneralUserCountry${index}`] ? "p-invalid" : ""
                }`}
                value={item.GeneralUserCountry}
                options={[
                  { label: "India", value: 1 },
                  { label: "USA", value: 2 },
                  { label: "Canada", value: 3 },
                ]}
                onChange={(e) =>
                  handleInputChange(index, "GeneralUserCountry", e.value)
                }
              />

              <small className="p-error">
                {errors[`GeneralUserCountry${index}`]}
              </small>
            </div>

            {/* SKILL */}

            <div className="col-8">
              <label>
                Skill <span className="RequiredLable">*</span>
              </label>

              <InputText
                value={item.GeneralUserSkill}
                placeholder="Ex: .NET Fullstack Developer"
                className={`w-full mt-2 ${
                  errors[`GeneralUserSkill${index}`] ? "p-invalid" : ""
                }`}
                onChange={(e) =>
                  handleInputChange(
                    index,
                    "GeneralUserSkill",
                    allowAddress(e.target.value, 40),
                  )
                }
              />

              <small className="p-error">
                {errors[`GeneralUserSkill${index}`]}
              </small>
            </div>

            {/* DELETE BUTTON */}

            {!IsEditAble && (
              <div className="col-4 flex justify-content-center mt-5">
                <Button
                  icon="pi pi-trash"
                  rounded
                  outlined
                  severity="danger"
                  onClick={() => removeForm(index)}
                  style={{ width: "30px", height: "30px" }}
                />
              </div>
            )}
          </div>
        ))}
      </Dialog>
    </div>
  );
}

export default UserList;
