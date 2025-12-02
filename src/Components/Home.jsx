import { FormDiaryEntryReact } from "./FormDiaryEntryReact";
import { DiaryContext } from "../Contexts/DiaryContext";
import { useContext } from "react";

export default function Home() {
  const { isModalActive, setIsModalActive } = useContext(DiaryContext);

  return (
    <>
      <div className="flex flex-col h-150 items-center justify-center">
        <h1 className="font-bold text-2xl">No Diary Entries Yet... 🫢</h1>
        {/* <span>Make your first entry with the New-Entry-Button</span> */}
      </div>
      {isModalActive ? (
        <FormDiaryEntryReact setIsModalActive={setIsModalActive} />
      ) : null}
    </>
  );
}
