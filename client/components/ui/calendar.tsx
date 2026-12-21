"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"
import { cn } from "@/lib/utils"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
    className,
    classNames,
    showOutsideDays = true,
    ...props
}: CalendarProps) {
    return (
        <DayPicker
            showOutsideDays={showOutsideDays}
            className={cn("p-3", className)}
            classNames={{
                root: "w-full",
                months: "relative flex w-full flex-col sm:flex-row gap-4",
                month: "w-full space-y-3",
                month_caption: "flex h-9 items-center justify-center px-10",
                caption_label: "font-serif text-lg font-medium text-ink",
                nav: "absolute inset-x-0 top-0 flex items-center justify-between",
                button_previous: "z-10 flex h-9 w-9 items-center justify-center rounded-md text-ink-2 hover:bg-paper-2 hover:text-ink disabled:opacity-30",
                button_next: "z-10 flex h-9 w-9 items-center justify-center rounded-md text-ink-2 hover:bg-paper-2 hover:text-ink disabled:opacity-30",
                month_grid: "w-full border-collapse",
                weekdays: "flex",
                weekday: "flex-1 min-w-9 text-center text-xs font-medium text-ink-3 py-1",
                week: "flex w-full mt-1",
                day: "flex-1 min-w-9 aspect-square max-h-12 p-0 text-center text-sm relative focus-within:z-20",
                day_button: "h-full w-full rounded-md font-medium tabular-nums text-ink transition-colors hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-accent-500 disabled:hover:bg-transparent",
                range_start: "bg-accent-600 rounded-l-md [&>button]:text-white [&>button]:hover:bg-accent-700",
                range_end: "bg-accent-600 rounded-r-md [&>button]:text-white [&>button]:hover:bg-accent-700",
                range_middle: "bg-accent-50 rounded-none [&>button]:text-accent-900 [&>button]:rounded-none",
                selected: "bg-accent-600 [&>button]:text-white",
                today: "[&>button]:underline [&>button]:decoration-accent-500 [&>button]:underline-offset-4",
                outside: "opacity-40",
                disabled: "opacity-40",
                hidden: "invisible",
                ...classNames,
            }}
            components={{
                Chevron: ({ orientation }) => {
                    const Icon = orientation === "left" ? ChevronLeft : ChevronRight
                    return <Icon className="h-4 w-4" />
                },
            }}
            {...props}
        />
    )
}
Calendar.displayName = "Calendar"

export { Calendar }
