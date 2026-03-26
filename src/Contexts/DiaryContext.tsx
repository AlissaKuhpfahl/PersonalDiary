import { createContext, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

export const DiaryContext = createContext(null);

export default function DiaryContextProvider({ children }) {
  const [isModalActive, setIsModalActive] = useState(false);
  const [diaryEntries, setDiaryEntries] = useState(() => {
    let lSEntries = localStorage.getItem("diaryEntries");
    return lSEntries === null ? [] : JSON.parse(lSEntries);
  });

  return (
    <DiaryContext
      value={{
        isModalActive,
        setIsModalActive,
        diaryEntries,
        setDiaryEntries,
      }}
    >
      {children}
    </DiaryContext>
  );
}
