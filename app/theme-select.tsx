"use client";

import Form from "next/form";
import styles from "./navbar.module.scss";
import { setTheme } from "./actions";
import { themes } from "./themes";

export function ThemeSelect() {
    return (
        <dialog
            className={styles.themes}
            id="themes"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    e.currentTarget.close();
                }
            }}
        >
            <h2>Choose a theme</h2>
            <Form action={setTheme}>
                {themes.map((theme) => (
                    <button
                        key={theme}
                        type="submit"
                        name="theme"
                        value={theme}
                        data-theme={theme}
                        className={styles.option}
                    >
                        {theme.replaceAll("-", " ")}
                        <span className={styles.swatches} aria-hidden="true">
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                                <span key={n} />
                            ))}
                        </span>
                    </button>
                ))}
            </Form>
            <button
                className={styles.close}
                commandfor="themes"
                command="close"
            >
                Close
            </button>
        </dialog>
    );
}
