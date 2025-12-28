import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

export function usePortfolioItems() {
  return useQuery({
    queryKey: [api.portfolio.list.path],
    queryFn: async () => {
      const res = await fetch(api.portfolio.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch portfolio");
      return api.portfolio.list.responses[200].parse(await res.json());
    },
  });
}

export function usePortfolioItem(id: number) {
  return useQuery({
    queryKey: [api.portfolio.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.portfolio.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch item");
      return api.portfolio.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}
