import { motion } from "framer-motion";

export default function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="h-10 w-10 rounded-full border-2 border-violet/20 border-t-violet"
      />
    </div>
  );
}
