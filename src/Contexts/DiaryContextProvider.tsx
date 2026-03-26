import { useState } from "react";
import type { ReactNode } from "react";
import { DiaryContext } from "./DiaryContext.tsx";

export function DiaryContextProvider({ children }: { children: ReactNode }) {
  const [isModalActive, setIsModalActive] = useState(false);
  const [diaryEntries, setDiaryEntries] = useState(() => {
    let lSEntries = localStorage.getItem("diaryEntries");
    return lSEntries === null ? [] : JSON.parse(lSEntries);
  });

  return (
    <DiaryContext.Provider
      value={{
        isModalActive,
        setIsModalActive,
        diaryEntries,
        setDiaryEntries,
      }}
    >
      {children}
    </DiaryContext.Provider>
  );
}
