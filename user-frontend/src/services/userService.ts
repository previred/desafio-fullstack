import axios from "axios";
import type { ApiResponse, UserRequest, UserResponse } from "../types/user";

const BASE_URL = "/api/v1/users";

export const userService = {
  getAll: () =>
    axios.get<ApiResponse<UserResponse[]>>(BASE_URL).then((r) => r.data),

  getById: (id: number) =>
    axios
      .get<ApiResponse<UserResponse>>(`${BASE_URL}/${id}`)
      .then((r) => r.data),

  create: (data: UserRequest) =>
    axios.post<ApiResponse<UserResponse>>(BASE_URL, data).then((r) => r.data),

  update: (id: number, data: UserRequest) =>
    axios
      .put<ApiResponse<UserResponse>>(`${BASE_URL}/${id}`, data)
      .then((r) => r.data),

  remove: (id: number) =>
    axios.delete<ApiResponse<null>>(`${BASE_URL}/${id}`).then((r) => r.data),
};
