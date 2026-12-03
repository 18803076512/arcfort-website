import type { ProductFitCheck } from "@/lib/content/product-fit-check";

export function ProductFitChecklist({ profile }: { profile: ProductFitCheck }) {
  return (
    <div className="border-t border-arc-line pt-5 lg:col-span-2">
      <p className="mb-3 text-sm leading-6 text-slate-700">
        The catalog reference and photo do not confirm fit. Use the part already installed as your
        starting point.
      </p>
      <ol className="grid gap-3 sm:grid-cols-3">
        {profile.checks.map(({ title, body }, index) => (
          <li key={title} className="border border-arc-line bg-white p-4">
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="text-sm font-black text-arc-blue">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-sm font-bold text-arc-midnight">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
