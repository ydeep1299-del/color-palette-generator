import { NavLink } from "react-router-dom";
import { FiGrid, FiDroplet, FiImage, FiRefreshCw, FiHeart, FiInfo, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext.jsx";

const links = [
  { to: "/", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/generator", label: "Palette Generator", icon: FiDroplet },
  { to: "/converter", label: "Color Converter", icon: FiRefreshCw },
  { to: "/extractor", label: "Image Extractor", icon: FiImage },
  { to: "/saved", label: "Saved Palettes", icon: FiHeart },
  { to: "/about", label: "About", icon: FiInfo },
];

export default function Sidebar({ onNavigate }) {
  const { isAuthenticated } = useAuth();

  return (
    <nav className="flex h-full flex-col gap-1 p-4">
      {links.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              isActive
                ? "bg-gradient-to-r from-violet/15 to-teal/10 text-violet dark:text-violet-soft"
                : "hover:bg-ink/5 dark:hover:bg-paper/5 opacity-80 hover:opacity-100"
            }`
          }
        >
          <Icon className="shrink-0" size={18} />
          {label}
        </NavLink>
      ))}

      {isAuthenticated && (
        <NavLink
          to="/profile"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              isActive
                ? "bg-gradient-to-r from-violet/15 to-teal/10 text-violet dark:text-violet-soft"
                : "hover:bg-ink/5 dark:hover:bg-paper/5 opacity-80 hover:opacity-100"
            }`
          }
        >
          <FiUser className="shrink-0" size={18} />
          Profile
        </NavLink>
      )}
    </nav>
  );
}
