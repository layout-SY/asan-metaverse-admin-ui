import { hasAdminRole } from "~/entities/admin-settings/model/admin-role.util";
import { ADMIN_ROLE_TYPE_CODES } from "~/entities/admin-settings/model/admin.enum";

import { _navigation1 } from "~/widgets/side-navigation/model/_navigation1";
import { _navigation2 } from "~/widgets/side-navigation/model/_navigation2";
import { _navigation3 } from "~/widgets/side-navigation/model/_navigation3";
import { _navigation4 } from "~/widgets/side-navigation/model/_navigation4";

export const buildNavigationItems = (roles: unknown) => {
  const items = [_navigation1, _navigation2, _navigation3];

  if (hasAdminRole(roles, ADMIN_ROLE_TYPE_CODES.SUPER_ADMIN)) {
    items.push(_navigation4);
  }

  return items;
};
