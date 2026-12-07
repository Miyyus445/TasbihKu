import TasbihDevice from "@/components/TasbihDevice";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-50 px-5">
      <button
        type="button"
        aria-label="Reset"
        className="corner-button touch-manipulation absolute top-5 left-5 flex h-12 w-12 items-center justify-center rounded-full text-slate-700"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Minus"
        className="corner-button touch-manipulation absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full text-slate-700"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
        </svg>
      </button>

      <TasbihDevice />
    </main>
  );
}
