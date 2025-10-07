import React, { useEffect, useState } from "react";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

interface User {
  id: number | string;
  name: string;
  email: string;
}

const SettingsPanel = ({ open, onClose }: SettingsPanelProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showProfileForm, setShowProfileForm] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  // Fetch user info when panel opens
  useEffect(() => {
    if (!open) return;
    fetch("http://localhost/myapp/get_user.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data: User) => {
        setUser(data);
        setName(data.name);
        setEmail(data.email);
      })
      .catch((err) => console.error("Error fetching user:", err));
  }, [open]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append("name", name);
      form.append("email", email);

      const res = await fetch("http://localhost/myapp/update_user.php", {
        method: "POST",
        body: form,
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) setStatus("✅ Profile updated!");
      else setStatus("❌ " + (data.error || "Failed to update profile"));
    } catch (err) {
      console.error(err);
      setStatus("❌ Network error");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setStatus("❌ New passwords do not match");
      return;
    }
    try {
      const form = new FormData();
      form.append("old_password", oldPassword);
      form.append("new_password", newPassword);

      const res = await fetch("http://localhost/myapp/change_password.php", {
        method: "POST",
        body: form,
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) setStatus("✅ Password changed!");
      else setStatus("❌ " + (data.error || "Failed to change password"));
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error(err);
      setStatus("❌ Network error");
    }
  };

  if (!open) return null;

  return (
    <div className="books-panel-overlay" onClick={onClose}>
      <aside className="books-panel" onClick={(e) => e.stopPropagation()}>
        <div className="books-panel-top">
          <h3>Settings</h3>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="books-panel-body">
          {status && <p>{status}</p>}

          {/* Buttons to show forms */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <button
              className="book-action view"
              onClick={() => {
                setShowProfileForm((prev) => !prev);
                setShowPasswordForm(false);
              }}
            >
              Update Profile
            </button>
            <button
              className="book-action view"
              onClick={() => {
                setShowPasswordForm((prev) => !prev);
                setShowProfileForm(false);
              }}
            >
              Change Password
            </button>
          </div>

          {/* Profile form */}
          {showProfileForm && (
            <form onSubmit={handleUpdateProfile} className="upload-form">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                required
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
              />
              <button type="submit">Update Profile</button>
            </form>
          )}

          {/* Change password form */}
          {showPasswordForm && (
            <form onSubmit={handleChangePassword} className="upload-form">
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Old Password"
                required
              />
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New Password"
                required
              />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm New Password"
                required
              />
              <button type="submit">Change Password</button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
};

export default SettingsPanel;
