"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="st-ink">
      <div className="st-pagehead">
        <h1>This page didn&apos;t load</h1>
        <p className="lede">Something went wrong while rendering it. Trying again usually works.</p>
      </div>
      <p className="st-more">
        <button type="button" onClick={reset} className="st-button">
          Try again
        </button>
      </p>
    </main>
  );
}
