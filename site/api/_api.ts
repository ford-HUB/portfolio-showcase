import axios from "axios";

const isProduction = process.env.NODE_ENV === "production";

export const apiBaseUrl =
  (isProduction
    ? process.env.NEXT_PRODUCTION_ORIGIN
    : process.env.NEXT_DEVELOPMENT_ORIGIN) ?? "";

export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10_000,
});
