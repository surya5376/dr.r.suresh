// Line drawing of a windpipe dividing into the airways of both lungs. Decorative only.

export function AirwaysMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 360"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={className}
    >
      {/* Windpipe and its cartilage rings */}
      <path d="M200 0V130" />
      <path d="M188 22q12 6 24 0M188 48q12 6 24 0M188 74q12 6 24 0M188 100q12 6 24 0" />
      {/* Main bronchi */}
      <path d="M200 130c-15 20-40 35-65 55M200 130c15 20 45 30 70 48" />
      {/* Left lung */}
      <path d="M135 185c-15 15-35 30-50 60M135 185c5 30 10 55 15 90" />
      <path d="M85 245q-20 20-30 45M85 245q5 40 10 65M150 275q-15 25-25 55M150 275q15 25 25 50" />
      {/* Right lung */}
      <path d="M270 178c20 12 40 27 52 52M270 178c-5 32-8 62-15 92" />
      <path d="M322 230q18 18 28 40M322 230q3 32-4 60M255 270q-10 25-23 50M255 270q15 25 27 48" />
    </svg>
  );
}
