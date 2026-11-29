import { useMemo } from "react";
import { useSearchParams } from "react-router";

export function useEventFilters() {
    const [searchParams, setSearchParams] = useSearchParams();
    const isPaidParams = searchParams.get("isPaid")
    const filters = {
        format: searchParams.get("format") || "",
        isPaid: isPaidParams === "true" ? true : isPaidParams === "false" ? false : "",
        category: searchParams.get("category") || "",
        search: searchParams.get("search") || "",
        city: searchParams.get("city") || "",
        sort: searchParams.get("sort") || "startDate",
        order: searchParams.get("order") || "asc",
        startDate: searchParams.get("startDate") || null,
        endDate: searchParams.get("endDate") || null,
    }
    function updateParams(updates) {
        const params = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, val]) => {
            if (val !== undefined && val !== "" && val !== null) {
                params.set(key, String(val));
            } else {
                params.delete(key);
            }
        });
        setSearchParams(params);
    }

    function apiQueryString() {
        const params = new URLSearchParams();
        // removed page and limit — fetchEvents controls those
        if (filters.format) params.set("format", filters.format);
        if (filters.isPaid !== "") params.set("isPaid", String(filters.isPaid));
        if (filters.category) params.set("category", String(filters.category));
        if (filters.search) params.set("search", String(filters.search));
        if (filters.city) params.set("city", String(filters.city));
        if (filters.sort) params.set("sort", String(filters.sort));
        if (filters.order) params.set("order", String(filters.order));
        if (filters.startDate) params.set("startDate", filters.startDate);
        if (filters.endDate) params.set("endDate", filters.endDate);

        return params.toString();
    }

    const hasActiveFilters = useMemo(() => {
        return Boolean(
            filters.search ||
            filters.category ||
            filters.city !== "" ||
            filters.isPaid !== "" ||
            filters.order !== "asc" ||
            filters.sort !== "startDate" ||
            filters.format ||
            filters.startDate ||     // ← add this
            filters.endDate,
        );
    }, [filters]);

    function resetFilters() {
        setSearchParams(new URLSearchParams())
    }


    return {
        updateParams,
        searchParams,
        filters,
        apiQueryString,
        hasActiveFilters,
        resetFilters
    }


}