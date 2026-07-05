import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({
  isAuthorized,
  children,
}: {
  isAuthorized: boolean;
  children?: React.ReactNode;
}) => {
  if (!isAuthorized) {
    return <Navigate to="/sign-in" replace />;
  }

  return children ? children : <Outlet />;
};

export default PrivateRoute;
