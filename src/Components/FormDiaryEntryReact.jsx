// let uuid = self.crypto.randomUUID();
// console.log(uuid); // for example "36b8f84d-df4e-4d49-b662-bcde71a8764f"
import { newDiaryEntry } from "../Contexts/diaryHelper";
import { DiaryContext } from "../Contexts/DiaryContext";
import { useContext } from "react";

// function storeDiaryEntries(diaryObject) {
//   const dEntries = localStorage.getItem("diaryEntries");
// }

export function FormDiaryEntryReact({ setIsModalActive }) {
  function submitHandler(event) {
    event.preventDefault();

    console.log(diaryEntries);

    const diaryEntry = newDiaryEntry(
      event.target.dDate.value,
      event.target.dTitle.value,
      event.target.dImageUrl.value,
      event.target.dContent.value
    );

    setDiaryEntries((prev) => {
      const updatedDiary = [{ diaryEntry }, ...prev];
      localStorage.setItem("diaryEntries", JSON.stringify(updatedDiary));
      console.log(updatedDiary);
      return updatedDiary;
    });

    console.log(diaryEntry);
    console.log("element", event.nativeEvent.submitter.name);

    setIsModalActive(false);
  }

  const { diaryEntries, setDiaryEntries } = useContext(DiaryContext);

  return (
    <>
      <div className="fixed top-25 left-35 right-20 bg-secondary w-[50%] border border-gray-300 rounded-sm p-5">
        <h3 className="font-bold text-center text-lg">- New Diary Entry -</h3>

        <div className="justify-center">
          <form method="dialog" action="" onSubmit={submitHandler}>
            <label className="floating-label mb-4 mt-4">
              <input
                type="date"
                name="dDate"
                placeholder="Date"
                className="input input-md"
              />
              <span>Date</span>
            </label>
            <label className="floating-label mb-4">
              <input
                type="text"
                name="dTitle"
                placeholder="Title"
                className="input input-md"
              />
              <span>Title</span>
            </label>
            <label className="floating-label mb-4">
              <input
                type="url"
                name="dImageUrl"
                value="https://www.de.de"
                placeholder="Image URL"
                className="input input-md"
              />
              <span>Image URL</span>
            </label>

            <label className="floating-label">
              <textarea
                className="border border-gray-300 rounded-sm"
                id="dContent"
                name="dContnent"
                rows="10"
                cols="35"
                placeholder="Diary Content"
              />
              <span>Diary Content</span>
            </label>

            <div className="flex justify-end gap-1.5 mt-5">
              <button className="btn" type="submit" name="btn-add" id="btn-add">
                Add Entry
              </button>
              <button
                className="btn"
                onClick={() => {
                  setIsModalActive(false);
                }}
                type="button"
                name="btn-cancel"
                id="btn-cancel"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
