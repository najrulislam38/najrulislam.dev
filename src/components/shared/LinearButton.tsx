import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export default function LinearButton({ title }: { title: string }) {
  return (
    <Button className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary transition duration-300 group uppercase">
      {title}
      <span className="bg-white rounded-full text-foreground p-1 transition-all duration-300 group-hover:ml-1">
        <ArrowRight />
      </span>
    </Button>
  );
}
