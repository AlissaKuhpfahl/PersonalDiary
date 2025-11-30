// const weekDays = [
//   "Sunday",
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
// ];

// let uuid = self.crypto.randomUUID();
// console.log(uuid); // for example "36b8f84d-df4e-4d49-b662-bcde71a8764f"

export function FormDiaryEntry() {
  return (
    <>
      <dialog id="my_modal_4" className="modal">
        <div className="modal-box w-11/12 max-w-5xl">
          <h3 className="font-bold text-center text-lg">New Diary Entry</h3>

          <div className="modal-action justify-center">
            <form method="dialog">
              <label className="floating-label mb-4">
                <input
                  type="date"
                  placeholder="Date"
                  className="input input-md"
                />
                <span>Date</span>
              </label>
              <label className="floating-label mb-4">
                <input
                  type="text"
                  placeholder="Title"
                  className="input input-md"
                />
                <span>Title</span>
              </label>
              <label className="floating-label mb-4">
                <input
                  type="url"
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
                  cols="50"
                  placeholder="Diary Content"
                />
                <span>Diary Content</span>
              </label>
              {/* if there is a button, it will close the modal */}
              <div className="flex justify-end">
                <button className="btn">Add Entry</button>
                <button className="btn">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
