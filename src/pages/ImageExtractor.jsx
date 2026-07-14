import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiCopy, FiCheck, FiSave } from "react-icons/fi";
import ImageUploader from "../components/upload/ImageUploader.jsx";
import Loader from "../components/ui/Loader.jsx";
import Modal from "../components/ui/Modal.jsx";
import Button from "../components/ui/Button.jsx";
import { extractDominantColors } from "../utils/colorUtils.js";
import { useClipboard } from "../hooks/useClipboard.js";
import { usePalette } from "../context/PaletteContext.jsx";

export default function ImageExtractor() {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [name, setName] = useState("");
  const canvasRef = useRef(null);
  const { copy, copiedValue } = useClipboard();
  const { savePalette } = usePalette();

  function handleImageSelected(file) {
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setResult(null);
    setLoading(true);

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      const scale = Math.min(1, 240 / Math.max(img.width, img.height));
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        setResult(extractDominantColors(imageData, 5));
      } catch (err) {
        toast.error("Could not read this image — try another file.");
      } finally {
        setLoading(false);
      }
    };
    img.onerror = () => {
      setLoading(false);
      toast.error("Could not load that image.");
    };
    img.src = url;
  }

  async function handleSave() {
    if (!result) return;
    await savePalette({ name: name || "Extracted palette", colors: result.dominant });
    setSaveOpen(false);
    setName("");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">Image Color Extractor</h1>
        <p className="mt-1 text-sm opacity-70">Upload a photo to pull its five dominant colors and average tone.</p>
      </div>

      <ImageUploader onImageSelected={handleImageSelected} />
      <canvas ref={canvasRef} className="hidden" />

      {imageUrl && (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="glass overflow-hidden rounded-2xl">
            <img src={imageUrl} alt="Uploaded preview" className="max-h-96 w-full object-contain" />
          </div>

          <div className="glass rounded-2xl p-5">
            {loading ? (
              <Loader label="Extracting colors" />
            ) : result ? (
              <>
                <p className="mb-3 text-xs font-medium uppercase tracking-wide opacity-50">Dominant colors</p>
                <div className="mb-5 grid grid-cols-5 gap-2">
                  {result.dominant.map((c) => (
                    <button
                      key={c}
                      onClick={() => copy(c)}
                      className="group flex flex-col items-center gap-1.5"
                      title={c}
                    >
                      <span
                        className="h-14 w-full rounded-lg shadow-sm transition-transform group-hover:scale-105"
                        style={{ backgroundColor: c }}
                      />
                      <span className="flex items-center gap-1 font-mono-data text-[10px] opacity-70">
                        {c}
                        {copiedValue === c ? <FiCheck size={10} /> : <FiCopy size={10} />}
                      </span>
                    </button>
                  ))}
                </div>

                <p className="mb-2 text-xs font-medium uppercase tracking-wide opacity-50">Average color</p>
                <button
                  onClick={() => copy(result.average)}
                  className="mb-5 flex w-full items-center justify-between rounded-lg px-4 py-3 font-mono-data text-sm text-white"
                  style={{ backgroundColor: result.average }}
                >
                  {result.average}
                  {copiedValue === result.average ? <FiCheck /> : <FiCopy />}
                </button>

                <div className="flex gap-2">
                  <Button icon={FiCopy} variant="ghost" onClick={() => copy(result.dominant.join(", "))}>
                    Copy palette
                  </Button>
                  <Button icon={FiSave} onClick={() => setSaveOpen(true)}>
                    Save palette
                  </Button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}

      <Modal open={saveOpen} onClose={() => setSaveOpen(false)} title="Save extracted palette">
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
