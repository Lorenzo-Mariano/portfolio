import type { Metadata } from "next";
import Image from "next/image";
import { projects } from "./projects";
import styles from "./page.module.scss";
import { list } from "@vercel/blob";

export const metadata: Metadata = { title: "Projects | Lorenzo Mariano" };

export default async function Projects() {
    const { blobs } = await list();

    return (
        <main className={styles.page}>
            <header>
                <h1>My Projects</h1>
            </header>

            {projects.map((project) => (
                <article
                    key={project.slug}
                    id={project.slug}
                    className={styles.project}
                >
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                    {project.stack.length > 0 && (
                        <ul className={styles.stack} aria-label="Built with">
                            {project.stack.map((tech) => (
                                <li key={tech}>{tech}</li>
                            ))}
                        </ul>
                    )}
                    {project.repo && (
                        <a href={project.repo}>View {project.name} on GitHub</a>
                    )}
                    <div className={styles.media}>
                        {blobs
                            .filter(
                                ({ pathname: p }) =>
                                    p.includes(".") &&
                                    p.split("/")[0] === project.slug,
                            )
                            .map((item) => {
                                const isImg = ["png", "jpg"].includes(
                                    item.pathname.split(".").at(-1)!,
                                );

                                const isVid = ["mp4", "mkv", "mov"].includes(
                                    item.pathname.split(".").at(-1)!,
                                );

                                if (isImg) {
                                    return (
                                        <Image
                                            key={item.etag}
                                            src={item.url}
                                            alt={item.pathname}
                                            // CSS will override; the idea is to not use fill
                                            // which takes the layout of parent (complex)
                                            width={1600}
                                            height={900}
                                            sizes="(max-width: 768px) 100vw, 768px"
                                        />
                                    );
                                }

                                if (isVid) {
                                    return (
                                        <video
                                            key={item.etag}
                                            aria-label={item.pathname}
                                            controls
                                            preload="metadata"
                                            loop
                                            autoPlay
                                        >
                                            <source
                                                src={item.url}
                                                type="video/mp4"
                                            />
                                        </video>
                                    );
                                }

                                return (
                                    <h1 key={item.etag}>
                                        Somehow rendered something that is
                                        neither an image nor a video.
                                    </h1>
                                );
                            })}
                    </div>
                </article>
            ))}
        </main>
    );
}
