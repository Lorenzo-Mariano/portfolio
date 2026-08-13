import Link from "next/link";
import styles from "./navbar.module.scss";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Themes />
      <Link href={"/"}>Home</Link>
      <Link href={"/projects"}>Projects</Link>
      <Link href={"/certificates"}>Certificates</Link>
      <Link href={"#themes"}>Themes</Link>
    </nav>
  );
}

function Themes() {
  return (
    <dialog id="themes">
      <h1>fjl;fjsdalk;fj</h1>
    </dialog>
  );
}
