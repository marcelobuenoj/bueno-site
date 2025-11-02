export default function SiteHeader({ children }) {
  return (
    <header className="w-full border-b border-neutral-200/60 py-4">
      <div className="mx-auto max-w-3xl px-4 text-center">
        {children || (
          <a
            href="/"
            className="text-sm font-medium tracking-wide text-neutral-700 hover:underline"
          >
            Marcelo Bueno
          </a>
        )}
      </div>
    </header>
  );
}
