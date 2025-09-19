import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();
  const currentUserEmail = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const currentUser = users.find((u) => u.email === currentUserEmail);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h2>Xin chào, {currentUser?.name || "User"} 👋</h2>
      <p>Chào mừng bạn đến với trang Welcome!</p>
      <button className="btn btn-danger mt-3" onClick={handleLogout}>
        Đăng xuất
      </button>
    </div>
  );
}

export default Welcome;
