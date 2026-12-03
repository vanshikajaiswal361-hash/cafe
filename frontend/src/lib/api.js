import axios from "axios";

const api = axios.create({
  baseURL: `${process.env.REACT_APP_BACKEND_URL}/api`,
});

export const getAdminToken = () => localStorage.getItem("lunaire-admin-token");
export const setAdminToken = (t) => localStorage.setItem("lunaire-admin-token", t);
export const clearAdminToken = () => localStorage.removeItem("lunaire-admin-token");
export const authHeaders = () => ({ Authorization: `Bearer ${getAdminToken()}` });

export function formatApiErrorDetail(detail) {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail.map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e))).filter(Boolean).join(", ");
  if (detail && typeof detail.msg === "string") return detail.msg;
  return String(detail);
}

export default api;
