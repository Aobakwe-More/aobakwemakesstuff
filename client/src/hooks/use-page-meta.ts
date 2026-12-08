import { useEffect } from "react";
import { PAGE_META } from "@/lib/pages";

export function usePageMeta(path: string) {
  useEffect(() => {
    const meta = PAGE_META[path];
    if (!meta) return;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [path]);
}
