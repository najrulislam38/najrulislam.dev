import Image from "next/image";
import logo from "./../../assets/logo.png";

export default function Logo() {
  return (
    <div className="max-w-[120px]">
      <Image src={logo} alt="logo" />
    </div>
  );
}
