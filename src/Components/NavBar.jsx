import { NavLink, Link } from "react-router";
import { useContext } from "react";
import { DiaryContext } from "../Contexts/DiaryContext";

function NavBar() {
  // const [isModalActive, setIsModalActive] = useState(false);
  const { setIsModalActive } = useContext(DiaryContext);
  return (
    <header>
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
      </div>
    </header>
  );
}

export default NavBar;
