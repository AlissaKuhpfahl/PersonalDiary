import { NavLink, Link } from "react-router";
import { useState } from "react";
import { FormDiaryEntryReact } from "./FormDiaryEntryReact";

function NavBar() {
  const [isModalActive, setIsModalActive] = useState(false);
  return (
    <>
      <div className="navbar shadow-md">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Personal Diary</a>
        </div>

        <nav className="flex-none">
          <ul className="menu font-bold menu-horizontal px-1">
            <li>
              <button
                className="btn"
                onClick={() => {
                  setIsModalActive(true);
                }}
              >
                ➕ New Entry
              </button>
            </li>
          </ul>
        </nav>
        {isModalActive ? (
          <FormDiaryEntryReact setIsModalActive={setIsModalActive} />
        ) : null}
      </div>
    </>
  );
}

export default NavBar;
