import { FormDiaryEntry } from "./FormDiaryEntry";

export function ModalDialog() {
  return (
    <>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      {/* <button
        className="btn"
        onClick={() => document.getElementById("my_modal_1").showModal()}
      >
        New Entry
      </button> */}
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          {/* <h3 className="font-bold text-lg">Hello!</h3>
          <p className="py-4">
            Press ESC key or click the button below to close
          </p> */}
          <div className="modal-action">
            <FormDiaryEntry />
            {/* <form method="dialog">
              <button className="btn">Add entry</button>
              <button className="btn">Close</button>
            </form> */}
          </div>
        </div>
      </dialog>
    </>
  );
}
