type Props = { className?: string };

export default function GridBackground({ className = "" }: Props) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-tech-grid ${className}`} />
  );
}
