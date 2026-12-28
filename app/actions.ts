"use server";

import { cookies } from "next/headers";
import { Theme, themes } from "./themes";

export async function setTheme(formData: FormData) {
    const theme = formData.get("theme") as Theme;
    if (!themes.includes(theme)) return;

    const store = await cookies();
    store.set("theme", theme, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
    });
}
