import { ExternalLink } from "lucide-react"
import { listings, listingsCheckedOn } from "@/lib/listings"
import { cn } from "@/lib/utils"

/** Our scores on other sites, each linking to the page it comes from. */
export function ListingScores({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <ul className="flex flex-wrap gap-x-10 gap-y-6">
        {listings.map((l) => (
          <li key={l.name}>
            <a href={l.url} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="flex items-baseline gap-1.5 tabular">
                <span className={cn("font-serif text-5xl leading-none", dark ? "text-white" : "text-ink")}>{l.score}</span>
                <span className={cn("text-sm", dark ? "text-white/70" : "text-ink-3")}>out of {l.outOf}</span>
              </span>
              <span
                className={cn(
                  "mt-2 flex items-center gap-1.5 text-sm underline-offset-4 group-hover:underline",
                  dark ? "text-white/85" : "text-ink-2",
                )}
              >
                {l.reviewCount} reviews on {l.name} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className={cn("mt-4 text-sm", dark ? "text-white/60" : "text-ink-3")}>Scores as of {listingsCheckedOn}.</p>
    </div>
  )
}
