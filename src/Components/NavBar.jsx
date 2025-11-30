import { NavLink, Link } from "react-router";

function NavBar() {
  return (
    <>
      <div className="navbar shadow-md">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Personal Diary</a>
        </div>

        <nav className="flex-none">
          <ul className="menu font-bold menu-horizontal px-1">
            {/* <li>
              <NavLink to="/">Home</NavLink>
            </li> */}
            <li>
              {/* Open the modal using document.getElementById('ID').showModal() method */}
              <button
                className="btn"
                onClick={() =>
                  document.getElementById("my_modal_4").showModal()
                }
              >
                New Entry
              </button>
              {/* <Link to="add">add</Link> */}
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}

export default NavBar;
