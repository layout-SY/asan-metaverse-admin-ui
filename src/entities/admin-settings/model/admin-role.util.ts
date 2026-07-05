import { ADMIN_ROLE_TYPE_CODES } from "~/entities/admin-settings/model/admin.enum";

const normalizeRoleCode = (raw: unknown): ADMIN_ROLE_TYPE_CODES | null => {
  if (typeof raw !== "string") return null;

  const code = raw.replace(/^ROLE_/, "").trim().toUpperCase();
  if (Object.values(ADMIN_ROLE_TYPE_CODES).includes(code as ADMIN_ROLE_TYPE_CODES)) {
    return code as ADMIN_ROLE_TYPE_CODES;
  }

  return null;
};

const getRoleCodeFromObject = (role: Record<string, unknown>): ADMIN_ROLE_TYPE_CODES | null => {
  return normalizeRoleCode(role.code) ?? normalizeRoleCode(role.roleTypeCode) ?? normalizeRoleCode(role.role);
};

export const extractAdminRoleCodes = (roles: unknown): ADMIN_ROLE_TYPE_CODES[] => {
  if (!Array.isArray(roles)) return [];

  const set = new Set<ADMIN_ROLE_TYPE_CODES>();
  for (const role of roles) {
    const normalized = typeof role === "string" ? normalizeRoleCode(role) : role && typeof role === "object" ? getRoleCodeFromObject(role as Record<string, unknown>) : null;
    if (normalized) {
      set.add(normalized);
    }
  }

  return Array.from(set);
};

export const hasAdminRole = (roles: unknown, targetRole: ADMIN_ROLE_TYPE_CODES): boolean => {
  return extractAdminRoleCodes(roles).includes(targetRole);
};
