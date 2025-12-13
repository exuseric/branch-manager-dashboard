"use client"

import { Button } from "@/components/ui/button"
import { getFilteredAction } from "@/app/(pages)/(homepage)/actions/actions"
import { useFilterStore } from "@/store/filter-store";
import { useDataStore } from "@/store/data-store";


export default function ApplyFilter({ searchParams }: { searchParams: Record<string, string> }) {
    const filters = useFilterStore((state) => state.filters);
    const dataStore = useDataStore((state) => state.setData)
    return (
        <Button variant="default" size="lg" className="w-full md:w-fit" onClick={async () => {
            const data = await getFilteredAction(filters)
            dataStore(data)
            console.log(data)
        }}>
            Apply Filter
        </Button>
    )
}