import { brand } from "@/lib/brand";
import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col gap-4 py-9 text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Mark size={34} />
          <span className="font-display font-bold text-white">{brand.wordmark}</span>
        </div>
        <div className="text-sm">Strategy · Social · Blueprint Marketing</div>
        <div className="text-sm">
          © {new Date().getFullYear()} {brand.name}. By {brand.founder}.
        </div>
      </div>
    </footer>
  );
}
