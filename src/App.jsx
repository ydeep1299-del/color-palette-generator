import { HashRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { PaletteProvider } from "./context/PaletteContext.jsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import AppLayout from "./components/layout/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import PaletteGenerator from "./pages/PaletteGenerator.jsx";
import ColorConverter from "./pages/ColorConverter.jsx";
import ImageExtractor from "./pages/ImageExtractor.jsx";
import SavedPalettes from "./pages/SavedPalettes.jsx";
import Profile from "./pages/Profile.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import Login from "./pages/auth/Login.jsx";
import SignUp from "./pages/auth/SignUp.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";
import ResetPassword from "./pages/auth/ResetPassword.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PaletteProvider>
          <HashRouter>
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "var(--color-ink-soft)",
                  color: "var(--color-paper)",
                  fontSize: "13px",
                },
              }}
            />
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/generator" element={<PaletteGenerator />} />
                <Route path="/converter" element={<ColorConverter />} />
                <Route path="/extractor" element={<ImageExtractor />} />
                <Route
                  path="/saved"
                  element={
                    <ProtectedRoute>
                      <SavedPalettes />
                    </ProtectedRoute>
                  }
                />
                <Route path="/about" element={<About />} />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Login is required, everything else is a discoverable feature page */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Additional feature pages referenced from the homepage / Discover
                    sidebar. Scaffolded with a consistent "coming soon" shell so
                    every link on the redesigned homepage resolves to a real route;
                    swap in real implementations page by page. */}
                <Route path="/explore" element={<ComingSoon title="Explore Palettes" />} />
                <Route path="/picker" element={<ComingSoon title="Color Picker" />} />
                <Route path="/contrast" element={<ComingSoon title="Contrast Checker" />} />
                <Route path="/visualizer" element={<ComingSoon title="Palette Visualizer" />} />
                <Route path="/tailwind-colors" element={<ComingSoon title="Tailwind Colors" />} />
                <Route path="/ai-bot" element={<ComingSoon title="AI Color Bot" />} />
                <Route path="/colors" element={<ComingSoon title="List of Colors" />} />
                <Route path="/gradients" element={<ComingSoon title="List of Gradients" />} />
                <Route path="/gradient-maker" element={<ComingSoon title="Gradient Maker" />} />
                <Route path="/gradient-palette" element={<ComingSoon title="Gradient Palette" />} />
                <Route path="/image-converter" element={<ComingSoon title="Image Converter" />} />
                <Route path="/svg-recolor" element={<ComingSoon title="SVG Recolor" />} />
                <Route path="/inspiration" element={<ComingSoon title="Palette Inspiration" />} />
                <Route path="/accessibility" element={<ComingSoon title="Accessibility Guide" />} />

                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </PaletteProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
