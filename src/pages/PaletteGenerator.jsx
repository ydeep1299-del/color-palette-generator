import { useState } from "react";
import { Reorder } from "framer-motion";
import toast from "react-hot-toast";
import { FiShuffle, FiRefreshCw, FiCopy, FiSave, FiCornerUpLeft, FiCornerUpRight } from "react-icons/fi";
import { usePalette } from "../context/PaletteContext.jsx";
import { useKeyPress } from "../hooks/useKeyPress.js";
import { useClipboard } from "../hooks/useClipboard.js";
import ColorCard from "../components/palette/ColorCard.jsx";
import Button from "../components/ui/Button.jsx";
import Modal from "../components/ui/Modal.jsx";
import HarmonyPanel from "../components/palette/HarmonyPanel.jsx";
import GradientGenerator from "../components/palette/GradientGenerator.jsx";
import ContrastChecker from "../components/palette/ContrastChecker.jsx";
import ColorBlindnessPreview from "../components/palette/ColorBlindnessPreview.jsx";
import ExportPanel from "../components/palette/ExportPanel.jsx";

const tabs = ["Harmonies", "Gradient", "Contrast", "Color blindness", "Export"];

export default function PaletteGenerator() {
  const {
    colors,
    setColors,
    locked,
    favorites,
    generate,
    toggleLock,
    toggleFavorite,
    updateColor,
    undo,
    redo,
    canUndo,
    canRedo,
    savePalette,
  } = usePalette();
  const { copy } = useClipboard();
  const [saveOpen, setSaveOpen] = useState(false);
  const [name, setName] = useState("");
  const [activeTab, setActiveTab] = useState("Harmonies");

  useKeyPress("Space", generate, [generate]);

  function shuffleUnlocked() {
    const unlockedPositions = colors.map((_, i) => i).filter((i) => !locked.has(i));
    const shuffledValues = [...unlockedPositions]
      .map((i) => colors[i])
      .sort(() => Math.random() - 0.5);
    const next = [...colors];
    unlockedPositions.forEach((pos, idx) => {
      next[pos] = shuffledValues[idx];
    });
    setColors(next);
  }

  async function handleCopyAll() {
    const ok = await copy(colors.join(", "));
    if (ok) toast.success("Palette copied to clipboard");
  }

  async function handleSave() {
    await savePalette(name || `Palette ${new Date().toLocaleDateString()}`);
    setSaveOpen(false);
    setName("");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">Palette Generator</h1>
        <p className="mt-1 text-sm opacity-70">
          Press <kbd className="rounded bg-ink/10 dark:bg-paper/10 px-1.5 py-0.5 font-mono-data">Space</kbd> to
          generate new colors. Lock the ones you want to keep.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button onClick={generate} icon={FiRefreshCw}>
          Generate New Palette
        </Button>
        <Button onClick={shuffleUnlocked} variant="outline" icon={FiShuffle}>
          Shuffle Unlocked Colors
        </Button>
        <Button onClick={handleCopyAll} variant="ghost" icon={FiCopy}>
          Copy Entire Palette
        </Button>
        <Button onClick={() => setSaveOpen(true)} variant="ghost" icon={FiSave}>
          Save Palette
        </Button>
        <div className="ml-auto flex gap-2">
          <Button onClick={undo} disabled={!canUndo} variant="subtle" icon={FiCornerUpLeft} aria-label="Undo" />
          <Button onClick={redo} disabled={!canRedo} variant="subtle" icon={FiCornerUpRight} aria-label="Redo" />
        </div>
      </div>

      <Reorder.Group
        as="div"
        axis="x"
        values={colors}
        onReorder={setColors}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
      >
        {colors.map((color, index) => (
          <ColorCard
            key={color + index}
            color={color}
            index={index}
            locked={locked.has(index)}
            favorited={favorites.has(index)}
            onToggleLock={toggleLock}
            onToggleFavorite={toggleFavorite}
            onChangeColor={updateColor}
          />
        ))}
      </Reorder.Group>

      <section className="glass rounded-2xl p-5">
        <div className="mb-5 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                activeTab === tab ? "bg-gradient-to-r from-violet to-teal text-white" : "hover:bg-ink/5 dark:hover:bg-paper/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Harmonies" && <HarmonyPanel baseColor={colors[0]} />}
        {activeTab === "Gradient" && <GradientGenerator />}
        {activeTab === "Contrast" && <ContrastChecker initialFg={colors[0]} initialBg={colors[colors.length - 1]} />}
        {activeTab === "Color blindness" && <ColorBlindnessPreview colors={colors} />}
        {activeTab === "Export" && <ExportPanel colors={colors} />}
      </section>

      <Modal open={saveOpen} onClose={() => setSaveOpen(false)} title="Save this palette">
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          placeholder="Give it a name…"
          className="w-full rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2 text-sm"
        />
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setSaveOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </div>
      </Modal>
    </div>
  );
}
