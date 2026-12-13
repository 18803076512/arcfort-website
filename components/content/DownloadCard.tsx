import { ChevronDown, Download } from "lucide-react";

type DownloadCardProps = {
  title: string;
  type: string;
  href: string;
  description: string;
  note: string;
  actionLabel?: string;
  fileSize?: string;
};

export function DownloadCard({
  title,
  type,
  href,
  description,
  note,
  actionLabel,
  fileSize,
}: DownloadCardProps) {
  if (fileSize) {
    return (
      <article className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 border-t border-arc-line pt-3 sm:gap-x-6 sm:pt-5">
        <h3 className="font-display text-base font-bold leading-tight text-arc-midnight sm:text-xl">
          {title}
        </h3>
        <details className="group col-span-full row-start-2">
          <summary className="-ml-1 flex min-h-11 w-fit max-w-[calc(100%-6rem)] cursor-pointer flex-wrap items-center gap-x-2 px-1 text-sm font-semibold text-arc-blue hover:underline focus-visible:-outline-offset-2 sm:max-w-[calc(100%-12rem)]">
            <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
            Details<span className="sr-only"> for {title}</span>
            <span data-nosnippet className="font-normal text-slate-600">{fileSize}</span>
          </summary>
          <p className="max-w-3xl text-sm leading-6 text-slate-700">{description}</p>
          <p className="mb-4 mt-2 max-w-3xl text-sm font-semibold leading-6 text-slate-600">{note}</p>
        </details>
        <a
          href={href}
          download
          aria-label={`Download ${type} – ${title}`}
          className="button-base col-start-2 row-span-2 row-start-1 min-w-20 gap-1.5 bg-arc-blue px-2 text-white hover:bg-arc-deep sm:min-w-44 sm:px-4"
        >
          <Download className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Download</span>
          {type}
        </a>
      </article>
    );
  }

  return (
    <article className="grid gap-5 border-t border-arc-line py-7 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-7">
      <div
        data-nosnippet
        className="flex h-12 w-16 items-center justify-center bg-arc-midnight text-xs font-black uppercase text-white"
      >
        {type}
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-xl font-black leading-tight text-arc-midnight sm:text-2xl">
          {title}
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{description}</p>
        <p className="mt-3 text-xs font-semibold leading-5 text-slate-600">{note}</p>
      </div>
      <a
        href={href}
        download
        className="button-base button-secondary w-full whitespace-nowrap sm:w-auto"
        aria-label={`Download ${title} as ${type}`}
      >
        {actionLabel ?? `Download ${type}`}
      </a>
    </article>
  );
}
