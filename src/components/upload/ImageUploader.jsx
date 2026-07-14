import { useCallback, useRef, useState } from "react";
import { FiUploadCloud, FiImage } from "react-icons/fi";

export default function ImageUploader({ onImageSelected }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = useCallback(
    (files) => {
      const file = files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        setError("Please upload an image file (PNG, JPG, WEBP).");
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        setError("Image is too large — please use a file under 12MB.");
        return;
      }
      setError("");
      onImageSelected(file);
    },
    [onImageSelected]
  );

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-12 text-center transition-colors ${
          dragOver ? "border-violet bg-violet/5" : "border-current/20 hover:border-violet/40"
        }`}
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-violet/20 to-teal/20 text-violet">
          <FiUploadCloud size={26} />
        </div>
        <p className="font-medium">Drag & drop an image, or click to browse</p>
        <p className="text-xs opacity-60">PNG, JPG, or WEBP — up to 12MB</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {error && (
        <p className="mt-2 flex items-center gap-2 text-sm text-coral">
          <FiImage /> {error}
        </p>
      )}
    </div>
  );
}
