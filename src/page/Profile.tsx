import { useEffect, useState } from "react";
import API_URL from "../services/api";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

function Profile() {
  const [profile, setProfile] = useState<any>(null);

  const getProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/Auth/profile`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      setProfile(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  const users = [
    {
      userId: 1,
      userName: "Kavinesh",
      userEmail: "kavi@gmail.com",
    },
    {
      userId: 2,
      userName: "Raj",
      userEmail: "raj@gmail.com",
    },
  ];

  return (
    <>
      <div className="flex justify-content-center mt-8">
        <Card title="Profile" className="w-25">
          <p>
            <b>User Id :</b> {profile?.userId}
          </p>

          <p>
            <b>User Name :</b> {profile?.userName}
          </p>

          <p>
            <b>User Email :</b> {profile?.userEmail}
          </p>

          <Button label="Refresh" icon="pi pi-refresh" onClick={getProfile} />
        </Card>
      </div>

      <div className="card">
        <h2>User List</h2>

        <DataTable
          value={users}
          paginator
          rows={5}
          stripedRows
          showGridlines
          responsiveLayout="scroll"
        >
          <Column field="userId" header="User Id" />
          <Column field="userName" header="User Name" />
          <Column field="userEmail" header="User Email" />
        </DataTable>
      </div>
    </>
  );
}
export default Profile;