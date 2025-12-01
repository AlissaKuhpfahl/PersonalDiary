import { FormDiaryEntryReact } from "./FormDiaryEntryReact";
import { ModalDialog } from "./ModalDialog";
import { useState } from "react";

export default function Home() {
  const [modalActive, setModalActice] = useState(false);

  return (
    <>
      <div className="flex flex-col h-150 items-center justify-center">
        <h1 className="font-bold text-2xl">No Diary Entries Yet... 😕</h1>
        <span>Make your first entry with the New-Entry-Button</span>
      </div>
      {/* <ModalDialog modalActive={modalActive}  /> */}
      {/* <FormDiaryEntryReact /> */}
    </>
  );
}
