import Image, { StaticImageData } from "next/image";

export default function Logo({ location }: { location: StaticImageData }) {
  return (
    <div className="max-w-[100px]">
      <Image src={location} alt="logo" />
    </div>
  );
}
