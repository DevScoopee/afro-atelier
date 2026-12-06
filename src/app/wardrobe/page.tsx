import { Suspense } from "react";
import { WardrobeStudio } from "@/components/WardrobeStudio";

export default function WardrobePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-muted">
          Loading Styling Wardrobe...
        </div>
      }
    >
      <WardrobeStudio />
    </Suspense>
  );
}
