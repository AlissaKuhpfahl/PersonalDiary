// import { NavLink, Link } from "react-router";
import { useContext } from "react";
import { DiaryContext } from "../Contexts/DiaryContext.tsx";

function NavBar() {
  // const [isModalActive, setIsModalActive] = useState(false);

  const diaryContext = useContext(DiaryContext);
  if (!diaryContext) {
    throw new Error("DiaryContext is not available");
  }
  const { setIsModalActive } = diaryContext;

  return (
    <header>
      <div className="navbar shadow-md bg-linear-to-tl from-violet-700 to-fuchsia-400">
        <div className="flex-1 font-[Meow_Script]">
          <a className="btn btn-ghost text-3xl">Web Diary</a>
        </div>

        <nav className="flex-none">
          <ul className="menu font-bold menu-horizontal px-1">
            <menu className="menu menu-horizontal btn mx-1">Menu</menu>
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
      </div>
    </header>
  );
}

export default NavBar;
