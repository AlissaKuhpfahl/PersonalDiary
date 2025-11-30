import { ModalDialog } from "./ModalDialog";

export default function Home() {
  return (
    <>
      <div className="flex flex-col h-150 items-center justify-center">
        <h1 className="font-bold">No Diary Entries Yet 😕</h1>
      </div>
      <ModalDialog />
    </>
  );
}
