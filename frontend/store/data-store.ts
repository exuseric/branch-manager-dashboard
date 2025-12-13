import { create } from "zustand";

interface DataStore {
  data: Record<string, string>[];
  setData: (data: DataStore["data"]) => void;
}

export const useDataStore = create<DataStore>((set) => ({
  data: [],
  setData: (data) => set({ data })
}));
