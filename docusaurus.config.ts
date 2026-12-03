import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'JIM 2027',
  tagline: "Journées d'Informatique Musicale 2027 — Cannes, France\n31 mai – 4 juin 2027 | Campus Georges Méliès",
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

    url: 'https://micbuffa.github.io',
  baseUrl: '/JIM2027WebSite/',   // ✅ not "/index.html" and must end with "/"
  //baseUrl: '/',
  organizationName: 'micbuffa',
  projectName: 'JIM2027WebSite',
  trailingSlash: true,
  deploymentBranch: 'gh-pages',
  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts'
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl:
          //  'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl:
          //  'https://github.com/micbuffa/IFC2026website',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'JIM 2027',
      logo: {
        alt: 'Logo JIM 2027',
        src: 'img/jim2027_logo.jpg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Appel à contributions',
        },
        {to: '/docs/dates', label: 'Dates importantes', position: 'left'},
        {to: '/docs/program', label: 'Programme', position: 'left'},
        {to: '/docs/keynotes', label: 'Conférenciers invités', position: 'left'},
        {to: '/docs/committees', label: 'Comités', position: 'left'},
        {to: '/docs/registration', label: 'Inscriptions', position: 'left'},
        {to: '/docs/sponsors', label: 'Sponsors', position: 'left'},
        {to: '/docs/venue', label: 'Lieu & Accès', position: 'left'},
        {to: '/docs/codeofconduct', label: 'Code de conduite', position: 'left'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Contacts',
          items: [
            {
              label: 'Email',
              href: 'mailto:michel.buffa@univ-cotedazur.fr',
            },
          ],
        },
        {
          title: 'Liens',
          items: [
            {
              label: 'Dépôt GitHub',
              href: 'https://github.com/micbuffa/JIM2027WebSite',
            },
            {
              label: 'Éditions antérieures des JIM',
              href: 'https://jimlac25.inria.fr/jim/#editions-anterieures',
            },
          ],
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
