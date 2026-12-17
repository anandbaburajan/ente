import ClosedPhotobook from "@/components/ClosedPhotobook";
import { Box } from "@mui/material";
import Head from "next/head";
import { useLayoutEffect, useRef } from "react";

export default function PhotobookIllustration({
    softcover = false,
}: {
    softcover?: boolean;
}) {
    const binding = softcover ? "Softcover" : "Hardcover";
    const stageRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const stage = stageRef.current!;
        const book = stage.firstElementChild!;
        const centerBook = () => {
            const stageBounds = stage.getBoundingClientRect();
            const faces = Array.from(book.children, (face) =>
                face.getBoundingClientRect(),
            );
            const left = Math.min(...faces.map((face) => face.left));
            const right = Math.max(...faces.map((face) => face.right));
            const top = Math.min(...faces.map((face) => face.top));
            const bottom = Math.max(...faces.map((face) => face.bottom));
            const x = (stageBounds.left + stageBounds.right - left - right) / 2;
            const y = (stageBounds.top + stageBounds.bottom - top - bottom) / 2;
            stage.style.translate = `${x}px ${y}px`;
        };
        centerBook();
        window.addEventListener("resize", centerBook);
        return () => window.removeEventListener("resize", centerBook);
    }, [softcover]);

    return (
        <>
            <Head>
                <title>{`${binding} · Ente Photobook`}</title>
            </Head>
            <Box
                component="main"
                sx={{
                    minHeight: "100dvh",
                    display: "grid",
                    placeItems: "center",
                    backgroundColor: "#000",
                }}
            >
                <Box
                    sx={{
                        width: "60vmin",
                        aspectRatio: "1",
                        outline: "1px dashed #808080",
                    }}
                >
                    <Box
                        ref={stageRef}
                        sx={{
                            height: "100%",
                            scale: "0.54",
                            "--book-pose":
                                "perspective(600vmin) rotateY(3deg) rotateX(47deg) rotateZ(-28deg)",
                            "--page-depth-scale": 3.2,
                            "--sheet-thickness": "10%",
                            "--front-cover-edge": softcover
                                ? undefined
                                : "linear-gradient(#20a540, #128934)",
                            "--bottom-page-brightness": 0.62,
                            "--bottom-page-line": "#a69f95",
                            "--page-bottom-shadow":
                                "inset 0 -12px 10px -3px rgb(35 31 26 / 32%)",
                        }}
                    >
                        <ClosedPhotobook
                            softcover={softcover}
                            src="/images/mountains-and-sun.svg"
                            alt={`Green ${binding.toLowerCase()} photobook with two mountain ridgelines and a solid yellow sun.`}
                        />
                    </Box>
                </Box>
            </Box>
        </>
    );
}
