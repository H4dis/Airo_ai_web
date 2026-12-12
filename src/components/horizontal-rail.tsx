import { useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/site/ui";

export function HorizontalRail({ children, label }: { children: ReactNode; label: string }) {
  const [viewport, api] = useEmblaCarousel({ direction: "rtl", align: "start", containScroll: "trimSnaps", dragFree: true });
  const [previous, setPrevious] = useState(false);
  const [next, setNext] = useState(false);
  const update = useCallback(() => {
    setPrevious(api?.canScrollPrev() ?? false);
    setNext(api?.canScrollNext() ?? false);
  }, [api]);
  useEffect(() => {
    if (!api) return;
    update();
    api.on("select", update).on("reInit", update);
    return () => { api.off("select", update).off("reInit", update); };
  }, [api, update]);

  return (
    <div className="flex min-w-0 items-center gap-1" role="group" aria-label={label}>
      <Button variant="ghost" className="size-9 min-h-9 shrink-0 px-0" disabled={!previous} onClick={() => api?.scrollPrev()} aria-label={`${label}؛ قبلی`} title="قبلی"><ChevronRight className="size-4" /></Button>
      <div ref={viewport} className="min-w-0 flex-1 overflow-hidden">
        <div className="flex touch-pan-y gap-2 py-2">{children}</div>
      </div>
      <Button variant="ghost" className="size-9 min-h-9 shrink-0 px-0" disabled={!next} onClick={() => api?.scrollNext()} aria-label={`${label}؛ بعدی`} title="بعدی"><ChevronLeft className="size-4" /></Button>
    </div>
  );
}