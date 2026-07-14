import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiTool, FiArrowLeft } from "react-icons/fi";

export default function ComingSoon({ title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass mx-auto mt-10 max-w-lg rounded-2xl p-10 text-center"
    >
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet/20 to-teal/20 text-violet">
        <FiTool size={22} />
      </div>
      <h1 className="mt-4 font-display text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm opacity-70">This feature is on the roadmap and coming soon.</p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-teal px-5 py-2.5 text-sm font-medium text-white"
      >
        <FiArrowLeft /> Back to home
      </Link>
    </motion.div>
  );
}
