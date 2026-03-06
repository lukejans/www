import { parse } from "node-html-parser";

/**
 * Inject gutter and spacer divs into layout containers. This is here
 * to improve DX by automatically injecting the layout divs instead of
 * having to insert them manually.
 *
 * - `<header>` gets gutters and spacers injected as its first and last children.
 * - Every direct `<section>` child of `<main>` gets gutters and spacers
 *   injected around it as siblings.
 *
 * Output structure for header:
 *   <header>
 *     <div class="gutter gutter-left"></div>
 *     <div class="spacer spacer-left"></div>
 *     ...content...
 *     <div class="spacer spacer-right"></div>
 *     <div class="gutter gutter-right"></div>
 *   </header>
 *
 * Output structure per section:
 *   <div class="gutter gutter-left"></div>
 *   <div class="spacer spacer-left"></div>
 *   <section>...</section>
 *   <div class="spacer spacer-right"></div>
 *   <div class="gutter gutter-right"></div>
 *
 * @type {() => import('vite').Plugin}
 */
export default function injectLayout() {
    return {
        name: "inject-layout",
        transformIndexHtml(html) {
            const root = parse(html);

            const header = root.querySelector("header");
            if (header) {
                header.insertAdjacentHTML("afterbegin", BEFORE_DIVS);
                header.insertAdjacentHTML("beforeend", AFTER_DIVS);
            }

            root.querySelectorAll("main > section").forEach((section) => {
                section.insertAdjacentHTML("beforebegin", BEFORE_DIVS);
                section.insertAdjacentHTML("afterend", AFTER_DIVS);
            });

            return root.toString();
        },
    };
}

const BEFORE_DIVS = /* html */ `
    <div aria-hidden="true" role="presentation" class="gutter gutter-left"></div>
    <div aria-hidden="true" role="presentation" class="spacer spacer-left"></div>
`;
const AFTER_DIVS = /* html */ `
    <div aria-hidden="true" role="presentation" class="spacer spacer-right"></div>
    <div aria-hidden="true" role="presentation" class="gutter gutter-right"></div>
`;
