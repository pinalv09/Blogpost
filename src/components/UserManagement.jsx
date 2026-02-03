import { useState, useEffect } from "react";
import EditProfileModal from "./EditProfileModal";
import "./EditProfile.css";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Fetch all users for list and count
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("https://696b4a8b624d7ddccaa0b6ec.mockapi.io/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Fetch users error:", err);
    }
  };

  const openEditModal = (id) => {
    setSelectedUserId(id);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedUserId(null);
    fetchUsers(); // Refresh list after modal closes
  };

  return (
    <div className="user-management">
      <h1>User Management</h1>
      <p>Total Users: {users.length}</p>

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id}>
            {user.name || user.fullname || "No Name"} - {user.mobile}
            <button onClick={() => openEditModal(user.id)}>Edit</button>
          </li>
        ))}
      </ul>

      {modalOpen && (
        <EditProfileModal onClose={closeModal} userId={selectedUserId} />
      )}
    </div>
  );
}
