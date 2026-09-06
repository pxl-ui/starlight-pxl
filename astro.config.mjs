// @ts-check

import react from "@astrojs/react";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import starlightSidebarTopics from "starlight-sidebar-topics";

const baseUrl = process.env.NODE_ENV === "development" ? undefined : "/starlight-pxl";

// https://astro.build/config
export default defineConfig({
  site: "https://pxl-ui.github.io",
  base: baseUrl,
	srcDir: "./app",
	publicDir: "./app/public",
	integrations: [
		react(),
		starlight({
			title: "Starlight PXL",
      logo: {
        src: './app/assets/houston.webp',
      },
			description: "A retro-style pixel art template for Astro Starlight",
			customCss: ["./app/styles/global.css"],
			head: [
        {
          tag: "link",
          attrs: {
            rel: "preload",
            as: "font",
            crossorigin: "anonymous",
            href: `${baseUrl ?? ""}/fonts/Able_5.ttf`,
            type: "font/ttf"
          }
        },
        {
          tag: "link",
          attrs: {
            rel: "preload",
            as: "font",
            crossorigin: "anonymous",
            href: `${baseUrl ?? ""}/fonts/Pixel_Digivolve.otf`,
            type: "font/otf"
          }
        },
        {
          tag: "link",
          attrs: {
            rel: "preload",
            as: "font",
            crossorigin: "anonymous",
            href: `${baseUrl ?? ""}/fonts/Monogram_Extended.ttf`,
            type: "font/ttf"
          }
        }
      ],
      plugins: [
        starlightSidebarTopics([
          {
            label: "Docs",
            icon: "open-book",
            link: "/guides/example/",
            items: [
              {
                label: 'Guides',
                items: [
                  // Each item here is one entry in the navigation menu.
                  { label: 'Example Guide', slug: 'guides/example' },
                ],
              },

            ]
          },
          {
            label: 'Reference',
            icon: "notes",
            badge: {
              text: "new"
            },
            link: "/reference/example",
            items: [{ autogenerate: { directory: 'reference' } }],
          },
        ])
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/pxl-ui/starlight-pxl",
        },
      ],
      components: {
        Footer: './app/components/starlight/Footer.astro',
        Header: './app/components/starlight/Header.astro',
        Hero: './app/components/starlight/Hero.astro',
        MobileMenuToggle: './app/components/starlight/MobileMenuToggle.astro',
        Pagination: './app/components/starlight/Pagination.astro',
        PageFrame: './app/components/starlight/PageFrame.astro',
        PageSidebar: './app/components/starlight/PageSidebar.astro',
        PageTitle: './app/components/starlight/PageTitle.astro',
        Search: './app/components/starlight/Search.astro',
        Sidebar: './app/components/starlight/Sidebar.astro',
        SocialIcons: './app/components/starlight/SocialIcons.astro',
        ThemeSelect: './app/components/starlight/ThemeSelect.astro',
      },
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
