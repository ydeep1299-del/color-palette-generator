import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiChevronDown, FiUser, FiLogOut } from "react-icons/fi";
import toast from "react-hot-toast";
import ThemeToggle from "../ui/ThemeToggle.jsx";
import Sidebar from "./Sidebar.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

function initials(name = "") {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?"
  );
}

function UserMenu() {
  const { profile, user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  async function handleLogout() {
    setOpen(false);
    try {
      await logout();
      toast.success("Logged out");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Could not log out");
    }
  }

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "Account";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-ink/5 dark:hover:bg-paper/5"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet to-teal text-xs font-semibold text-white">
          {initials(displayName)}
        </span>
        <span className="hidden text-sm font-medium sm:inline">{displayName}</span>
        <FiChevronDown size={14} className="opacity-60" />
      </button>

      {open && (
        <div className="glass absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl py-1 shadow-xl">
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-ink/5 dark:hover:bg-paper/5"
          >
            <FiUser size={14} /> Profile
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-coral hover:bg-coral/10"
          >
            <FiLogOut size={14} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();

  return (
    <header className="sticky top-0 z-40 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet to-teal text-white">
            H
          </span>
          Hue
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
          <Link to="/" className="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-paper/5">
            Home
          </Link>
          <Link to="/generator" className="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-paper/5">
            Generator
          </Link>
          <Link to="/extractor" className="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-paper/5">
            Image Extractor
          </Link>
          {isAuthenticated && (
            <Link to="/saved" className="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-paper/5">
              Saved Palettes
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {!loading &&
            (isAuthenticated ? (
              <UserMenu />
            ) : (
              <>
                <Link to="/login" className="rounded-xl px-4 py-2 text-sm font-medium hover:bg-ink/5 dark:hover:bg-paper/5">
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl bg-gradient-to-r from-violet to-teal px-4 py-2 text-sm font-medium text-white shadow-md shadow-violet/20"
                >
                  Sign Up
                </Link>
              </>
            ))}
        </div>

        <button
          className="grid h-9 w-9 place-items-center rounded-lg hover:bg-ink/5 dark:hover:bg-paper/5 md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-current/10 md:hidden">
          <Sidebar onNavigate={() => setMobileOpen(false)} />
          <div className="flex flex-col items-center gap-3 pb-4">
            <ThemeToggle />
            {!loading &&
              (isAuthenticated ? (
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2 text-sm font-medium hover:bg-ink/5 dark:hover:bg-paper/5"
                >
                  Profile
                </Link>
              ) : (
                <div className="flex gap-3">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2 text-sm font-medium hover:bg-ink/5 dark:hover:bg-paper/5"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl bg-gradient-to-r from-violet to-teal px-4 py-2 text-sm font-medium text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              ))}
          </div>
        </div>
      )}
    </header>
  );
}
