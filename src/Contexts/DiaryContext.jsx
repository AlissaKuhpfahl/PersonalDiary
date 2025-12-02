import { createContext, useState } from "react";

export const DiaryContext = createContext(null);

export default function DiaryContextProvider({ children }) {
  const [isModalActive, setIsModalActive] = useState(false);

  return (
    <DiaryContext value={{ isModalActive, setIsModalActive }}>
      {children}
    </DiaryContext>
  );
}
