import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

type DiaryContextType = {
  isModalActive: boolean;
  setIsModalActive: Dispatch<SetStateAction<boolean>>;
  diaryEntries: any[];
  setDiaryEntries: Dispatch<SetStateAction<any[]>>;
};

export const DiaryContext = createContext<DiaryContextType | null>(null);
