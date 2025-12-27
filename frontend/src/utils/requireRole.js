export function requireRole(requiredRole) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || user.role !== requiredRole) {
    throw new Error("Unauthorized");
  }
}
