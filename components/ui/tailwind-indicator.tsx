import { isProduction } from "@/lib/utils";

export function TailwindIndicator() {
  if (isProduction()) return null;

  return (
    <div className="fixed bottom-1 left-1 z-50 flex h-6 w-6 items-center justify-center rounded-full bg-gray-800 p-3 font-mono text-xs text-white">
      <div className="block tablet:hidden desktop:hidden">mb</div>
      <div className="hidden tablet:block desktop:hidden">tb</div>
      <div className="hidden tablet:hidden desktop:block">dt</div>
    </div>
  );
}
