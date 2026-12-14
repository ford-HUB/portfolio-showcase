import axios from "axios";

/** Unset in an environment with no API; features that need it stay hidden. */
export const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL ?? "";

export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10_000,
});
