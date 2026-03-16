function Footer() {
  return (
    <footer className="bg-marvel-darkgray mt-12 border-t-2 border-zinc-900 py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-6">
        <div className="flex flex-col items-center gap-2">
          <div className="group flex items-center gap-2">
            <div className="bg-marvel-red px-4 py-1">
              <span className="oswald text-3xl font-bold tracking-tighter text-white uppercase">
                Marvel
              </span>
            </div>
            <span className="font-display text-xl font-medium tracking-widest text-white/80">
              STILLS
            </span>
          </div>
          <p className="max-w-xs text-center text-sm text-zinc-600">
            The ultimate fan destination for cinematic excellence. High-quality
            shots of our favorite heroes.
          </p>
        </div>
        <div className="mx-auto max-w-7xl px-4 pt-8 text-center">
          <p className="text-[10px] tracking-[0.3em] text-zinc-700 uppercase">
            © {new Date().getFullYear()} MARVEL STILLS. ALL RIGHTS RESERVED BY
            MARVEL STUDIOS. FOR FAN APPRECIATION ONLY.
          </p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
