import { useUserStore } from "~/entities/users/model/user.store";
import { useAuthStore } from "~/features/auth/model/auth.store";

import useApi from "~/shared/lib/hooks/use-api";
import { authApi } from "~/entities/auth/api";
import { CustomException } from "~/shared/lib/exceptions/custom.exception";

import { LOCAL_STORAGE_ACCESS_TOKEN_KEY as AT_KEY, LOCAL_STORAGE_REFRESH_TOKEN_KEY as RT_KEY } from "~/shared/config/constants";
import { getJwtTokenStatus } from "~/shared/lib/utils/token.util";

const useAuth = () => {
  const { execute } = useApi();

  const setUser = useUserStore((state) => state.setUser);
  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  const getAuthentication = async (loginId: string, password: string) => {
    await execute(() => authApi.signIn({ loginId, password }), {
      onSuccess: (data) => {
        const { accessToken, refreshToken } = data;
        localStorage.setItem(AT_KEY, accessToken);
        localStorage.setItem(RT_KEY, refreshToken);

        setUser({ ...data.profile, roles: data.roles });
        setIsAuthenticated(true);
      },
      onError: (err) => {
        if (err instanceof CustomException) {
          throw err;
        } else if (err instanceof Error) {
          alert(err.message);
        }
      },
    });
  };

  const refreshAuthentication = async () => {
    const rt = localStorage.getItem(RT_KEY);
    if (!rt) return;
    const requestedRefreshToken = rt;

    const jwtTokenStatus = getJwtTokenStatus(rt);

    if (!jwtTokenStatus.isValid || !jwtTokenStatus.isActive) {
      localStorage.removeItem(AT_KEY);
      localStorage.removeItem(RT_KEY);
      return;
    }

    await execute(() => authApi.refreshToken(rt), {
      onSuccess: (data) => {
        // Ignore stale refresh responses when another auth flow (e.g. sign-in) has already replaced the token.
        const currentRefreshToken = localStorage.getItem(RT_KEY);
        if (!currentRefreshToken || currentRefreshToken !== requestedRefreshToken) return;

        const { accessToken, refreshToken, profile, roles } = data || {};
        if (!accessToken || !refreshToken || !profile) return;

        localStorage.setItem(AT_KEY, accessToken);
        localStorage.setItem(RT_KEY, refreshToken);

        setUser({ ...profile, roles });
        setIsAuthenticated(true);
      },
      silent: true,
    });
  };

  const rmAuthentication = async () => {
    try {
      // await execute(() => authApi.signout(), {
      //   onSuccess: () => {},
      // });
    } catch {
      //
    } finally {
      localStorage.removeItem(AT_KEY);
      localStorage.removeItem(RT_KEY);
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  return { getAuthentication, refreshAuthentication, rmAuthentication };
};

export default useAuth;
