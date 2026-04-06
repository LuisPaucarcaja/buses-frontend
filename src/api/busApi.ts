import type { Bus } from "../models/Bus";
import type { PageResponse } from "../models/PageResponse";


const BASE_URL = "http://localhost:8080/api/bus";

export class ApiError extends Error {
  public code: string;

  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

//
export const getBuses = async (
  page: number = 0,
  size: number = 10
): Promise<PageResponse<Bus>> => {
  const response = await fetch(`${BASE_URL}?page=${page}&size=${size}`);

  if (!response.ok) {
    throw new Error("Failed to fetch buses");
  }

  const data = await response.json();

  return data;
};

// 
export const getBusById2 = async (id: number) => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return response;
};

export const getBusById = async (id: number): Promise<Bus> => {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (response.status === 404) {
    throw new ApiError("BUS_NOT_FOUND");
  }

  if (!response.ok) {
    throw new ApiError("BUS_FETCH_ERROR");
  }

  return response.json();
};