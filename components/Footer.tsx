import { Logo } from "./Nav";

export default function Footer() {
  return (
    <footer className="bg-ink px-5 py-14 text-paper md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo light />
          <p className="mt-4 max-w-md text-sm text-paper/60">
            Foldline Studio is a fictitious studio. This website is a sample project designed and built by{" "}
            <a
              href="https://x.com/teamredesignx"
              className="text-paper underline decoration-flame underline-offset-4 hover:text-flame"
            >
              Team Redesign
            </a>
            . All names, figures, addresses and quotes are invented.
          </p>
        </div>
        <p className="label text-paper/50">© {new Date().getFullYear()} Team Redesign · Sample project</p>
      </div>
    </footer>
  );
}
