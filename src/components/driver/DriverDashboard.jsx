import React, { useEffect, useState } from "react";
import axios from "axios";

const DriverDashboard = () => {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetchMyTrips();
  }, []);

  const fetchMyTrips = async () => {
    const token = localStorage.getItem("token");
    const driverEmail = localStorage.getItem("email"); // already stored during login

    try {
      const response = await axios.get(`http://localhost:8080/api/driver/mytrips?email=${driverEmail}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTrips(response.data);
    } catch (error) {
      console.error("Error fetching driver trips", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🚗 My Assigned Trips</h2>

      {trips.length === 0 ? (
        <p>No trips assigned today.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee</th>
              <th>Pickup</th>
              <th>Drop</th>
              <th>Time</th>
              <th>Cab Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip) => (
              <tr key={trip.id}>
                <td>{trip.id}</td>
                <td>{trip.employeeName}</td>
                <td>{trip.pickup}</td>
                <td>{trip.dropLocation}</td>
                <td>{trip.pickupTime}</td>
                <td>{trip.cabType}</td>
                <td>{trip.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DriverDashboard;
