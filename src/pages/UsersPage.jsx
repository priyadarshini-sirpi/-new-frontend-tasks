import { useContext } from "react";
import Users from "../components/Users";
import ThemeContext from "../context/ThemeContext";

function UsersPage() {
  const { darkMode } = useContext(ThemeContext);

  return <Users darkMode={darkMode} />;
}

export default UsersPage;