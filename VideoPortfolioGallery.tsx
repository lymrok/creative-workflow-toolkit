import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

type Project = { title: string; video: string; poster?: string }

type Props = {
    projects: Project[]
    columns: number
    spacing: number
    cornerRadius: number
    textColor: string
    background: string
    style?: React.CSSProperties
}

/**
 * Responsive, click-to-play portfolio video gallery.
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function VideoPortfolioGallery(props: Props) {
    const { projects = [], columns = 2, spacing = 20, cornerRadius = 8,
        textColor = "#FFFFFF", background = "#141414", style } = props
    const [active, setActive] = React.useState<number | null>(null)
    const container = React.useRef<HTMLDivElement>(null)
    const [width, setWidth] = React.useState(600)
    React.useEffect(() => {
        if (!container.current || typeof ResizeObserver === "undefined") return
        const observer = new ResizeObserver(entries => {
            setWidth(entries[0].contentRect.width)
        })
        observer.observe(container.current)
        return () => observer.disconnect()
    }, [])
    const visibleColumns = width < 500 ? 1 : Math.max(1, columns)

    return (
        <div ref={container} style={{
            ...style, width: "100%", height: "auto", color: textColor,
            display: "grid", gap: spacing,
            gridTemplateColumns: "repeat(" + visibleColumns + ", minmax(0, 1fr))"
        }}>
            {projects.length === 0 && (
                <div style={{ background, padding: 32, borderRadius: cornerRadius,
                    gridColumn: "1 / -1", textAlign: "center" }}>
                    Add your video projects in the Framer properties panel.
                </div>
            )}
            {projects.map((project, index) => (
                <article key={index} style={{ minWidth: 0 }}>
                    <div style={{ position: "relative", aspectRatio: "16 / 9",
                        overflow: "hidden", borderRadius: cornerRadius, background }}>
                        {active === index && project.video ? (
                            <video src={project.video} poster={project.poster || undefined}
                                controls autoPlay playsInline preload="metadata"
                                aria-label={project.title || "Portfolio video"}
                                style={{ width: "100%", height: "100%", display: "block",
                                    objectFit: "contain" }} />
                        ) : (
                            <button type="button" disabled={!project.video}
                                onClick={() => setActive(index)}
                                aria-label={project.video ? "Play " + project.title : "Video unavailable"}
                                style={{ width: "100%", height: "100%", border: 0, padding: 0,
                                    position: "relative", cursor: project.video ? "pointer" : "default",
                                    background, color: "#FFFFFF" }}>
                                {project.poster && <img src={project.poster} alt=""
                                    loading="lazy" style={{ width: "100%", height: "100%",
                                    objectFit: "cover", display: "block" }} />}
                                <span style={{ position: "absolute", inset: 0, display: "grid",
                                    placeItems: "center" }}>
                                    <span style={{ borderRadius: 999, background: "rgba(0,0,0,.65)",
                                        padding: "14px 20px", fontSize: 13, fontWeight: 600 }}>
                                        {project.video ? "Play film" : "No video yet"}
                                    </span>
                                </span>
                            </button>
                        )}
                    </div>
                    <h3 style={{ margin: "10px 0 0", fontSize: 15, fontWeight: 500,
                        overflowWrap: "anywhere" }}>{project.title || "Untitled project"}</h3>
                </article>
            ))}
        </div>
    )
}

addPropertyControls(VideoPortfolioGallery, {
    projects: {
        type: ControlType.Array, title: "Projects",
        control: {
            type: ControlType.Object,
            controls: {
                title: { type: ControlType.String, title: "Title", defaultValue: "Project" },
                video: { type: ControlType.File, title: "Video", allowedFileTypes: ["mp4", "webm"] },
                poster: { type: ControlType.Image, title: "Cover" },
            },
        },
        defaultValue: [],
    },
    columns: { type: ControlType.Number, title: "Columns", defaultValue: 2, min: 1, max: 4, step: 1 },
    spacing: { type: ControlType.Number, title: "Gap", defaultValue: 20, min: 0, max: 80 },
    cornerRadius: { type: ControlType.Number, title: "Radius", defaultValue: 8, min: 0, max: 40 },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: "#FFFFFF" },
    background: { type: ControlType.Color, title: "Background", defaultValue: "#141414" },
})
