import Image from "next/image";
import logo from "./../../assets/images/logo.png";

export default function Logo() {
  return (
    <div className="max-w-[100px]">
      <Image src={logo} alt="logo" />
    </div>
  );
}
