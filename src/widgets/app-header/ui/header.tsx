import { useNavigate } from "react-router-dom";
import "./header.css";

import { useAuthStore } from "~/features/auth/model/auth.store";

import useAuth from "~/features/auth/use-auth";

import languageIcon from "~/shared/assets/icons/language.icon";
import logoutIcon from "~/shared/assets/icons/logout.icon";

const Header = () => {
  const { rmAuthentication } = useAuth();
  const navigate = useNavigate();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const handleLogout = () => {
    rmAuthentication();
    navigate("/sign-in");
  };

  return (
    <header id="header">
      <button type="button" onClick={() => navigate("/")}>
        <h2>Admin</h2>
      </button>
      <div id="header-right">
        <ul className="header-list">
          <li className="header-list-item">
            <button type="button" className="header-button">
              {languageIcon}
            </button>
          </li>
          {isAuthenticated && (
            <li className="header-list-item">
              <button type="button" className="header-button" onClick={handleLogout}>
                {logoutIcon}
              </button>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
};

export default Header;
