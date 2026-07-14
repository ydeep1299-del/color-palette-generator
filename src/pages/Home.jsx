import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiDroplet,
  FiCompass,
  FiImage,
  FiEye,
  FiLayers,
  FiCrosshair,
  FiGrid,
  FiCpu,
  FiArrowRight,
} from "react-icons/fi";

const features = [
  {
    to: "/generator",
    icon: FiDroplet,
    title: "Palette Generator",
    desc: "Generate five-color palettes, lock the ones you like, and shuffle the rest.",
    gradient: "from-violet to-indigo-400",
  },
  {
    to: "/explore",
    icon: FiCompass,
    title: "Explore Palettes",
    desc: "Browse palettes made and saved by the community for instant inspiration.",
    gradient: "from-teal to-emerald-400",
  },
  {
    to: "/extractor",
    icon: FiImage,
    title: "Image Picker",
    desc: "Upload a photo and pull its dominant colors plus the average tone.",
    gradient: "from-amber to-orange-400",
  },
  {
    to: "/contrast",
    icon: FiEye,
    title: "Contrast Checker",
    desc: "Check WCAG contrast ratios to keep text accessible on any background.",
    gradient: "from-coral to-rose-400",
  },
  {
    to: "/visualizer",
    icon: FiLayers,
    title: "Palette Visualizer",
    desc: "Preview a palette applied to real UI mockups before you commit.",
    gradient: "from-violet-soft to-violet",
  },
  {
    to: "/picker",
    icon: FiCrosshair,
    title: "Color Picker",
    desc: "Fine-tune a single color across HEX, RGB, HSL, and CMYK.",
    gradient: "from-teal to-cyan-400",
  },
  {
    to: "/tailwind-colors",
    icon: FiGrid,
    title: "Tailwind Colors",
    desc: "Browse the full Tailwind CSS color palette with shades and copy codes.",
    gradient: "from-sky-400 to-violet",
  },
  {
    to: "/ai-bot",
    icon: FiCpu,
    title: "AI Color Bot",
    desc: "Describe a mood or brand and get a palette generated for you.",
    gradient: "from-amber to-coral",
  },
];

const discoverLinks = [
  { to: "/colors", label: "List of Colors" },
  { to: "/gradients", label: "List of Gradients" },
  { to: "/gradient-maker", label: "Gradient Maker" },
  { to: "/gradient-palette", label: "Gradient Palette" },
  { to: "/image-converter", label: "Image Converter" },
  { to: "/svg-recolor", label: "SVG Recolor" },
  { to: "/tailwind-colors", label: "Tailwind Colors" },
  { to: "/inspiration", label: "Palette Inspiration" },
  { to: "/accessibility", label: "Accessibility Guide" },
  { to: "/saved", label: "Saved Palettes" },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet/10 px-3 py-1 text-xs font-medium text-violet">
          Everything for color, in one place
        </p>
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Find the palette your project has been missing.
        </h1>
        <p className="mt-4 text-base opacity-70">
          Generate, extract, convert, and explore color with tools built for designers and developers.
        </p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        {/* Feature grid */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
          {features.map(({ to, icon: Icon, title, desc, gradient }, i) => (
            <motion.div
              key={to}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <Link
                to={to}
                className="glass group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${gradient} opacity-20 blur-2xl transition-opacity group-hover:opacity-40`}
                />
                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold">{title}</p>
                  <p className="mt-1 text-sm opacity-70">{desc}</p>
                </div>
                <span className="mt-auto flex items-center gap-1 text-sm font-medium text-violet opacity-0 transition-opacity group-hover:opacity-100">
                  Open <FiArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </section>

        {/* Discover sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass h-fit rounded-2xl p-5"
        >
          <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider opacity-50">Discover</p>
          <nav className="flex flex-col">
            {discoverLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg px-2 py-2.5 text-sm font-medium transition-colors hover:bg-violet/10 hover:text-violet"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.aside>
      </div>
    </div>
  );
}
