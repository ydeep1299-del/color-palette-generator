import toast from "react-hot-toast";
import { FiDownload, FiLink, FiCode, FiFileText } from "react-icons/fi";
import {
  downloadFile,
  downloadPng,
  paletteToJson,
  paletteToCssVariables,
  paletteToTailwindConfig,
  encodePaletteToUrl,
} from "../../utils/exportUtils.js";
import { useClipboard } from "../../hooks/useClipboard.js";

export default function ExportPanel({ colors }) {
  const { copy } = useClipboard();

  const actions = [
    {
      label: "Download PNG",
      icon: FiDownload,
      onClick: () => downloadPng(colors),
    },
    {
      label: "Download JSON",
      icon: FiFileText,
      onClick: () => downloadFile("palette.json", paletteToJson({ colors }), "application/json"),
    },
    {
      label: "CSS variables",
      icon: FiCode,
      onClick: () => downloadFile("palette-variables.css", paletteToCssVariables(colors), "text/css"),
    },
    {
      label: "Tailwind config",
      icon: FiCode,
      onClick: () => downloadFile("tailwind.colors.js", paletteToTailwindConfig(colors), "text/javascript"),
    },
    {
      label: "Copy share link",
      icon: FiLink,
      onClick: async () => {
        const url = encodePaletteToUrl(colors);
        const ok = await copy(url);
        if (ok) toast.success("Share link copied to clipboard");
      },
    },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map(({ label, icon: Icon, onClick }) => (
        <button
          key={label}
          onClick={onClick}
          className="inline-flex items-center gap-2 rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2 text-xs font-medium hover:bg-violet/10"
        >
          <Icon /> {label}
        </button>
      ))}
    </div>
  );
}
