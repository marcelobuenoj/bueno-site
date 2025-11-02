// src/components/SiteFooter.jsx
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-neutral-200/60 py-8 mt-12">
      <div className="mx-auto max-w-3xl px-4 text-center text-sm text-neutral-500">
        © {year} Marcelo Bueno — bueno.news
      </div>
    </footer>
  );
}
