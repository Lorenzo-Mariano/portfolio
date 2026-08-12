import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href={"/"}>Home</Link>
      <Link href={"/projects"}>Projects</Link>
      <Link href={"/certificates"}>Certificates</Link>
    </nav>
  );
}
