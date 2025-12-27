import { apiRequest } from "./api";

export async function login(username, password) {
  const response = await apiRequest("/auth/login/", "POST", {
    username,
    password,
  });

  localStorage.setItem("token", response.access);
  localStorage.setItem("user", JSON.stringify(response.user));

  return response.user;
}

export function logout() {
  localStorage.clear();
}
