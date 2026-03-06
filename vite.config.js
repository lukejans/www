import injectLayout from "./plugins/inject-layout";
import injectSvgPatterns from "./plugins/inject-svg";

/** @type {import('vite').UserConfig} */
export default {
    plugins: [injectLayout(), injectSvgPatterns()],
};
