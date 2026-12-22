import { divisions, divisionPath } from "@/data/site";
import { muted } from "@/lib/styles";
import { Link } from "./Link";
import { Icon } from "./Icon";
import { Photo } from "./Photo";

export function DivisionCards() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {divisions.map((d, i) => (
        <article
          key={d.id}
          className="group flex flex-col overflow-hidden rounded-[4px] border border-[#deded8] bg-white transition-shadow hover:shadow-xl"
        >
          <div className="relative isolate overflow-hidden bg-navy">
            <Photo
              name={d.id}
              alt=""
              className="aspect-[1.55] w-full object-cover object-[center_34%] transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-0 left-0 bg-navy px-4 py-2 text-xs font-bold tracking-[.15em] text-[#e0bd76]">
              0{i + 1} / DIVISION
            </span>
          </div>
          <div className="flex grow flex-col items-start p-6">
            <p className="text-sm font-semibold text-[#795b24]">{d.category}</p>
            <h3 className="mt-2 font-display text-[23px] leading-tight font-bold tracking-tight">
              Royal Garud {d.name}
            </h3>
            <p className={`mt-3 mb-5 text-[15px] leading-relaxed ${muted}`}>{d.description}</p>
            <Link
              to={divisionPath(d.id)}
              className="mt-auto inline-flex min-h-11 items-center gap-3 text-sm font-bold text-navy underline decoration-gold underline-offset-4 hover:text-[#795b24]"
            >
              Explore More <span className="sr-only">about {d.name}</span>
              <Icon name="arrow" size={17} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
