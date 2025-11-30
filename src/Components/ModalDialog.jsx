import { FormDiaryEntry } from "./FormDiaryEntry";

export function ModalDialog() {
  return (
    <>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <div className="modal-action">
            <FormDiaryEntry />
          </div>
        </div>
      </dialog>
    </>
  );
}
