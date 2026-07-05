import { Navigate, Outlet } from "react-router-dom";
import { ADMIN_ROLE_TYPE_CODES } from "~/entities/admin-settings/model/admin.enum";
// import { ADMIN_ROLE_TYPE_CODES } from "~/entities/admin-settings/model/admin.enum";
import { extractAdminRoleCodes } from "~/entities/admin-settings/model/admin-role.util";

const RoleBasedRoute = ({ userRoles, children }: { userRoles: unknown; children?: React.ReactNode }) => {
  const normalizedRoles = extractAdminRoleCodes(userRoles);
  if (!normalizedRoles.some((role) => Object.values(ADMIN_ROLE_TYPE_CODES).includes(role))) {
    return <Navigate to="/401" replace />;
  }

  return children ? children : <Outlet />;
};

export default RoleBasedRoute;
