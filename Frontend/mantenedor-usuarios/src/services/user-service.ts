import axios from 'axios';
import { environment } from '../environment/environtment';

const API_URL = environment.apiBaseUrl;

export const getUsers = () => axios.get(API_URL);
export const createUser = (user: any) => axios.post(API_URL, user);
export const updateUser = (id: number, user: any) => axios.put(`${API_URL}/${id}`, user);
export const deleteUser = (id: number) => axios.delete(`${API_URL}/${id}`);

