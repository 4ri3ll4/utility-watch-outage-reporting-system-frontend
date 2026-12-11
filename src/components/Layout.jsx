
import { NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <div>
      <h1>UtilityWatch</h1>

      <nav>
        <NavLink to="/">Home</NavLink>{" | "}
        <NavLink to="/subscribers">Subscribers</NavLink>{" | "}
        <NavLink to="/technicians">Technicians</NavLink>{" | "}
        <NavLink to="/trade-skills">Trade skills</NavLink>{" | "}
        <NavLink to="/service-zones">Service zones</NavLink>{" | "}
        <NavLink to="/outage-reports">Outage reports</NavLink>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}

export default Layout;
