import Link from "next/link";

interface ProductProps {
  title: string;
  comingSoon?: boolean;
  description: string;
}

export function Product({ title, description, comingSoon }: ProductProps) {
  return (
    <Link
      className="relative h-[400px] w-full rounded-[20px] border-[3px] border-[#828282]/80"
      href="#"
    >
      <div className="relative z-30 flex h-full w-full overflow-hidden bg-contain bg-no-repeat p-6 desktop:p-9">
        <div className="mt-auto space-y-1">
          <p className="text-sm font-medium text-zinc-400">{description}</p>
          <div className="flex items-center gap-2.5">
            <p className="text-3xl font-semibold text-white">{title}</p>
            {comingSoon && (
              <span className="inline-flex rounded-lg border border-zinc-400 bg-zinc-700 px-2 py-1.5 text-xs font-medium leading-3">
                출시예정
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
