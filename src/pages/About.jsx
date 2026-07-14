import { FiGithub } from "react-icons/fi";

const stack = [
  "React (Vite)", "Tailwind CSS", "React Router", "Chroma.js",
  "Framer Motion", "React Icons", "Canvas API", "Clipboard API",
];

export default function About() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">About Hue</h1>
        <p className="mt-3 text-sm opacity-70">
          Hue is a color palette studio built to explore what a small, focused design tool can feel
          like when the craft details get real attention — generation, conversion, extraction, and
          export, all in one place.
        </p>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-display font-semibold">Built with</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span key={item} className="rounded-full bg-ink/5 dark:bg-paper/10 px-3 py-1 text-xs font-medium">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-display font-semibold">A student project, built like a product</h2>
        <p className="mt-2 text-sm opacity-70">
          This started as a college assignment and grew into a portfolio piece — the goal
          throughout was to treat every screen, empty state, and micro-interaction with the same
          care a shipped product would get.
        </p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm text-violet hover:underline"
        >
          <FiGithub /> View source on GitHub
        </a>
      </div>
    </div>
  );
}
