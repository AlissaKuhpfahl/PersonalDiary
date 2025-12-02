import { FormDiaryEntryReact } from "./FormDiaryEntryReact";
import { DiaryContext } from "../Contexts/DiaryContext";
import { useContext } from "react";

export default function Home() {
  const { isModalActive, setIsModalActive, diaryEntries, setDiaryEntries } =
    useContext(DiaryContext);

  console.log(diaryEntries, diaryEntries.length);

  return (
    <>
      {diaryEntries.length === 0 ? (
        <div className="flex flex-col h-150 items-center justify-center">
          <h1 className="font-bold text-2xl">No Diary Entries Yet... 🫢</h1>
          {/* <span>Make your first entry with the New-Entry-Button</span> */}
        </div>
      ) : (
        <div className="flex flex-col h-150 items-center justify-center">
          <h1 className="font-bold text-2xl">
            {diaryEntries.length} Diary entries available
          </h1>
        </div>
      )}

      {isModalActive ? (
        <FormDiaryEntryReact setIsModalActive={setIsModalActive} />
      ) : null}
    </>
  );
}
