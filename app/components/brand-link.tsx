import Image from "next/image";
import Link from "next/link";
import logo from "../../public/images/erna-logo.png";
import { site } from "../site-content";

export function BrandLink() {
  return (
    <Link className="brand" href="/">
      <Image src={logo} alt="" width={46} height={46} />
      <span>{site.name}</span>
    </Link>
  );
}
