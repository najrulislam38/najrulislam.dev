import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function HeroCard() {
  return (
    <Card className="hidden  absolute -bottom-44 left-10 lg:flex items-center gap-3 rounded-2xl bg-white/10  px-4 py-3 text-white border-none  shadow-md w-fit mt-10">
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} className="fill-white text-white" />
        ))}

        <span className="text-sm font-semibold">39+</span>
      </div>

      <div className="flex  leading-tight">
        <span className="text-sm text-white/80">
          80% of learners report improved <br />
          career readiness after using Coach.
        </span>
      </div>
    </Card>
  );
}
