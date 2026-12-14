import axios from "axios";

const isProduction = process.env.NEXT_ENV === 'production' as string
export const apiBaseUrl = isProduction ? process.env.NEXT_DEVELOPMENT_ORIGIN : process.env.NEXT_PRODUCTION_ORIGIN

export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10_000,
});
