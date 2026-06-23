import Image from "next/image";
import { WireframePlaceholder } from "@/src/features/interactive-note/components/wireframes/wireframe-placeholder";
import {
  hasWireframeVariant,
  WireframeVariant,
} from "@/src/features/interactive-note/components/wireframes/wireframe-registry";

type WireframeSlotProps = {
  imageUrl?: string;
  wireframeKey?: string;
  selected?: boolean;
  note?: string;
  compact?: boolean;
  size?: "sm" | "lg";
  className?: string;
};

export function WireframeSlot({
  imageUrl,
  wireframeKey,
  selected = false,
  note,
  compact = true,
  size = "sm",
  className = "",
}: WireframeSlotProps) {
  const slotClassName = `${
    compact ? "aspect-[5/4] min-h-[88px]" : "min-h-[140px]"
  } w-full overflow-hidden rounded-lg bg-paper/80 ${
    selected ? "ring-1 ring-primary/30" : ""
  } ${className}`;

  if (imageUrl) {
    return (
      <div className={`relative ${slotClassName}`} aria-hidden="true">
        <Image
          src={imageUrl}
          alt=""
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 50vw, 240px"
        />
      </div>
    );
  }

  if (hasWireframeVariant(wireframeKey)) {
    return (
      <div className={`flex items-start p-2 ${slotClassName}`} aria-hidden="true">
        <WireframeVariant
          wireframeKey={wireframeKey}
          size={size}
          className="w-full"
        />
      </div>
    );
  }

  return <WireframePlaceholder note={note} compact={compact} />;
}

type ReferenceScreenSlotProps = {
  imageUrl?: string;
  wireframeKeys?: string[];
  note?: string;
};

export function ReferenceScreenSlot({
  imageUrl,
  wireframeKeys = [],
  note,
}: ReferenceScreenSlotProps) {
  if (imageUrl) {
    return (
      <div className="relative min-h-[180px] w-full overflow-hidden rounded-2xl border border-black/10 bg-white">
        <Image
          src={imageUrl}
          alt=""
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 560px"
        />
      </div>
    );
  }

  if (wireframeKeys.length > 0) {
    return (
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {wireframeKeys.map((key) => (
          <div
            key={key}
            className="flex min-h-[200px] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:p-5"
          >
            <WireframeVariant wireframeKey={key} size="lg" className="flex-1" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full">
      <WireframePlaceholder note={note} />
    </div>
  );
}
