import axios from "axios";

const api = axios.create({
  baseURL: "https://apis-feijuca-production.ul0sru.easypanel.host",
});

// Registrar usuário
export async function registrarUsuario(user: { name: string; email: string; password: string }) {
  const response = await api.post("/users", user);
  return response.data;
}

// Login
export async function login(data: { email: string; password: string }) {
  const response = await api.post("/users/login", data);
  return response.data;
}

// Logout
export async function logout() {
  const response = await api.post("/users/logout");
  return response.data;
}

// Listar usuários
export async function listarUsuarios() {
  const response = await api.get("/users");
  return response.data;
}

