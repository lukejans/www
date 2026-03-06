import { parse } from "node-html-parser";

/**
 * Inject SVG patterns in elements that contain the `bg-pattern`
 * class. This is here to improve DX by automatically injecting
 * the SVG pattern instead of having to insert it manually.
 *
 * @type {() => import('vite').Plugin}
 */
export default function injectSvgPatterns() {
    return {
        name: "inject-svg-patterns",
        transformIndexHtml(html) {
            const root = parse(html);

            root.querySelector("body").insertAdjacentHTML(
                "afterbegin",
                SVG_DEFS,
            );

            root.querySelectorAll(".bg-pattern").forEach((el) => {
                let patternClass;

                if (el.classList.contains("pattern-grid")) {
                    patternClass = "pattern-grid";
                } else if (el.classList.contains("pattern-diag")) {
                    patternClass = "pattern-diag";
                } else if (el.classList.contains("pattern-dots")) {
                    patternClass = "pattern-dots";
                } else {
                    return;
                }

                const SVG_PATTERN = `
                    <svg hidden aria-hidden="true" class="svg-pattern">
                      <rect width="100%" height="100%" fill="url(#${patternClass})" />
                    </svg>
                    `;

                el.insertAdjacentHTML("beforeend", SVG_PATTERN);
            });

            return root.toString();
        },
    };
}

const SVG_DEFS = /* html */ `
    <svg
        hidden
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        class="svg-defs"
    >
        <defs>
            <pattern
                id="pattern-diag"
                width="4"
                height="4"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
            >
                <line
                    stroke="currentColor"
                    stroke-width="1.5"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="4"
                />
            </pattern>
            <pattern
                id="pattern-grid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
            >
                <svg
                    hidden
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="10"
                    height="10"
                    fill="none"
                >
                    <path
                        d="M0 0V-1H-1V0H0ZM0 0V1H24V0V-1H0V0ZM0 24H1V0H0H-1V24H0Z"
                        fill="currentColor"
                    />
                </svg>
            </pattern>
            <pattern
                id="pattern-dots"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
            >
                <circle cx="4" cy="4" r="0.75" fill="currentColor" />
            </pattern>
        </defs>
    </svg>
    `;
