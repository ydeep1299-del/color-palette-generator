export default function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-gradient-to-r from-ink/5 via-ink/10 to-ink/5 dark:from-paper/5 dark:via-paper/10 dark:to-paper/5 bg-[length:200%_100%] ${className}`}
    />
  );
}
