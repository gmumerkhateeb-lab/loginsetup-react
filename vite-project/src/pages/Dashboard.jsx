import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="mb-6 text-lg">Welcome, {user?.name || "User"}!</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-lg p-4">
          <h2 className="font-bold text-xl mb-2">Profile</h2>
          <p>Email: {user?.email}</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4">
          <h2 className="font-bold text-xl mb-2">My Services</h2>
          <ul className="list-disc list-inside">
            <li>Web Development</li>
            <li>UI/UX Design</li>
            <li>Consulting</li>
          </ul>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4">
          <h2 className="font-bold text-xl mb-2">Statistics</h2>
          <p>Projects Completed: 12</p>
          <p>Active Tasks: 5</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
