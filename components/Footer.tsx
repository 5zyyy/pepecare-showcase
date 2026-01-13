export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-700">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo/Brand */}
          <div className="flex items-center gap-2">
            <span className="font-bungee text-lg text-black dark:text-zinc-50">
              PEPECARE
            </span>
          </div>

          {/* Copyright */}
          <div className="text-sm text-zinc-600 dark:text-zinc-400 text-center md:text-right">
            <p>© {new Date().getFullYear()} PEPECARE. A satirical showcase project.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
