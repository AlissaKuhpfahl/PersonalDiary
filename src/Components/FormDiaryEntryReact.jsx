// let uuid = self.crypto.randomUUID();
// console.log(uuid); // for example "36b8f84d-df4e-4d49-b662-bcde71a8764f"

export function FormDiaryEntryReact({ setIsModalActive }) {
  function submitHandler(event) {
    event.preventDefault();

    console.log("element", event.nativeEvent.submitter.name);
  }

  return (
    <>
      <div className="fixed top-25 left-55 right-20 bg-secondary w-[50%] border border-gray-300 rounded-sm p-5">
        <h3 className="font-bold text-center text-lg">- New Diary Entry -</h3>

        <div className="justify-center">
          <form method="dialog" action="" onSubmit={submitHandler}>
            <label className="floating-label mb-4 mt-4">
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
