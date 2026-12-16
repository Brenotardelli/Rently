import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { LuBedDouble } from "react-icons/lu";
import { defineConfig } from "vite";

const favicon = renderToStaticMarkup(createElement(LuBedDouble, { size: 32, color: "#0f8a6b" }));

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "rently-favicon",
      transformIndexHtml() {
        return [{
          tag: "link",
          attrs: { rel: "icon", href: `data:image/svg+xml,${encodeURIComponent(favicon)}` },
        }];
      },
    },
  ],
});
