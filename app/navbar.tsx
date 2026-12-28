import Link from "next/link";
import styles from "./navbar.module.scss";
import { ThemeSelect } from "./theme-select";

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <ThemeSelect />
            <Link href={"/"}>Home</Link>
            <Link href={"/projects"}>Projects</Link>
            <Link href={"/certificates"}>Certificates</Link>
            <button command="show-modal" commandfor="themes">
                Themes
            </button>
        </nav>
    );
}
