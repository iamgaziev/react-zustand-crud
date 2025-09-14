import axios from "axios";
import { create } from "zustand";

const api = "https://687f2e50efe65e520088a330.mockapi.io/menu";

export const useTodoAsync = create((set, get) => ({
  data: [],
  isLoading: false,

  GetData: async () => {
    try {
      set({ isLoading: true });
      const { data } = await axios.get(api);
      set({ data, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ isLoading: false });
    }
  },

  addUser: async (newUser) => {
    try {
      await axios.post(api, newUser);
      get().GetData();
    } catch (error) {
      console.error(error);
    }
  },

  deleteUser: async (id) => {
    try {
      await axios.delete(`${api}/${id}`);
      get().GetData();
    } catch (error) {
      console.error(error);
    }
  },

  editUser: async (updated) => {
    try {
      await axios.put(`${api}/${updated.id}`, updated);
      get().GetData();
    } catch (error) {
      console.error(error);
    }
  },

  checkedUser: async (updated) => {
    updated.status = !updated.status;
    try {
      await axios.put(`${api}/${updated.id}`, updated);
      get().GetData();
    } catch (error) {
      console.error(error);
    }
  },
}));
