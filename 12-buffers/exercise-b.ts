// nvim-school — Module 12: Buffers (exercise-b)
// This file is the navigation target for buffer-switching exercises.
// Switch to this buffer from exercise.ts and back — see the README for tasks.

type Permission =
  | "read"
  | "write"
  | "delete"
  | "admin";

type RolePermissions = Record<string, Permission[]>;

const rolePermissions: RolePermissions = {
  admin: ["read", "write", "delete", "admin"],
  member: ["read", "write"],
  viewer: ["read"],
};

function hasPermission(
  role: string,
  permission: Permission
): boolean {
  const allowed = rolePermissions[role] ?? [];
  return allowed.includes(permission);
}

function getPermissions(role: string): Permission[] {
  return [...(rolePermissions[role] ?? [])];
}

type AuditEntry = {
  userId: string;
  action: string;
  timestamp: number;
  success: boolean;
};

function createAuditEntry(
  userId: string,
  action: string,
  success: boolean
): AuditEntry {
  return { userId, action, timestamp: Date.now(), success };
}

void hasPermission;
void getPermissions;
void createAuditEntry;
