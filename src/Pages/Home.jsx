import { FormDiaryEntryReact } from "../Components/FormDiaryEntryReact.tsx";
import { DiaryContext } from "../Contexts/DiaryContext.tsx";
import { useContext } from "react";
import DiaryCard from "../Components/DiaryCard.jsx";

export default function Home() {
  const { isModalActive, setIsModalActive, diaryEntries, setDiaryEntries } =
    useContext(DiaryContext);

  console.log(diaryEntries, diaryEntries.length);

  return (
    <>
      <div className="flex min-h-screen">
        {/* <aside className=" sticky h-screen top-0 bg-linear-to-r from-green-500  to-purple-500">
          <h1 className="font-bold text-xl mb-3 underline text-violet-800">
            Heute
          </h1>
          <section
            className="hover:bg-purple-500 rounded-md"
            onClick={() => {
              alert("🤮");
            }}
          >
            <h2 className="text-md">7.2.2026</h2>
            <div className="flex flex-col">
              <p className="max-w-40 text-sm text-">
                Heute war ein seltsamer Tag, aber...
              </p>
              <p className="text-sm">Mood: ☺️</p>
            </div>
          </section>
          <h1 className="font-bold text-xl underline mb-3 text-violet-800">
            Letzte 7 Tage
          </h1>
          <h1 className="font-bold text-xl underline mb-3 text-violet-800">
            Letzte 30 Tage
          </h1>
        </aside> */}
        {diaryEntries.length === 0 ? (
          <div className="flex flex-col h-150 items-center justify-center">
            <h1 className="font-bold text-2xl">No Diary Entries Yet... 🫢</h1>
          </div>
        ) : (
          <div className="flex flex-col items-center ">
            <h1 className="font-bold text-2xl">
              {diaryEntries.length} Diary entries available
            </h1>
            <DiaryCard />
          </div>
        )}

        {isModalActive ? (
          <FormDiaryEntryReact setIsModalActive={setIsModalActive} />
        ) : null}
      </div>
    </>
  );
}
