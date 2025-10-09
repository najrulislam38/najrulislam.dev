import { Sparkle } from "lucide-react";

export default function SectionSubTitle({ title }: { title: string }) {
  return (
    <h3 className="flex gap-3 font-bold text-xl">
      <Sparkle /> {title}
    </h3>
  );
}
