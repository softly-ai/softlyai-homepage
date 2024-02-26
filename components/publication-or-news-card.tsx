interface PublicationOrNewsCardProps {
  meta: string;
  title: string;
}

export function PublicationOrNewsCard({
  meta,
  title,
}: PublicationOrNewsCardProps) {
  return (
    <article className="flex h-full min-h-[212px] flex-col gap-4 rounded-md bg-white p-6 desktop:p-9">
      <header>
        <span className="text-sm text-muted-foreground">{meta}</span>
      </header>
      <div>
        <h2 className="text-balance break-keep text-lg font-semibold text-card-foreground">
          {title}
        </h2>
      </div>
    </article>
  );
}
