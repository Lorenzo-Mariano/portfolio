export type Media =
    | { type: "image"; src: string; alt: string }
    | { type: "video"; src: string; label: string; poster?: string };

// Separate paragraphs in `body` with a blank line, e.g.
// writeup: [{ heading: "The problem", body: `First paragraph.
//
// Second paragraph.` }],
export type Section = { heading: string; body: string };

export type Project = {
    writeup?: Section[];
    slug: string;
    name: string;
    description: string;
    stack: string[];
    repo?: string;
};

export const projects: Project[] = [
    {
        slug: "aniwiki",
        name: "Aniwiki",
        description: "A wiki for looking up anime, built on a GraphQL API.",
        stack: ["Next.js", "TypeScript", "Apollo Client", "GraphQL", "Sass"],
        repo: "https://github.com/Lorenzo-Mariano/aniwiki",
    },
    {
        slug: "browser-reader",
        name: "Browser Reader",
        description: "Read EPub and PDF files in your browser.",
        stack: ["React Router", "TypeScript", "NestJS", "S3 storage"],
        repo: "https://github.com/Lorenzo-Mariano/browser-notes",
    },
    {
        slug: "capstone",
        name: "SRSHS Enrollment System",
        description:
            "An enrollment system with user roles and PDF, Excel and Word exports.",
        stack: ["Laravel 11", "PHP", "Bootstrap", "Tailwind CSS"],
        repo: "https://github.com/Lorenzo-Mariano/srshs-enrollment-system",
    },
];
