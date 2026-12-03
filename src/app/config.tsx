import { FaTelegram } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa6";
import { SiBluesky, SiPython } from "react-icons/si";
import {
    RiNextjsFill,
    RiTailwindCssFill,
    RiOpenaiFill,
    RiWordpressFill,
} from "react-icons/ri";
import {
    SiSolidity,
    SiGo,
    SiRust,
    SiEthers,
    SiWeb3Dotjs,
    SiTypescript,
    SiShadcnui,
    SiPrisma,
    SiWoocommerce,
    SiReact,
    SiSupabase,
    SiExpress,
    SiEthereum,
    SiJavascript,
    SiCplusplus,
    SiNodedotjs,
    SiNestjs,
    SiDjango,
    SiFlask,
    SiNextdotjs,
    SiMysql,
    SiPostgresql,
    SiFirebase,
    SiMongodb,
    SiIpfs,
    SiBinance,
    SiPolygon,
    SiSolana,
    SiJest,
    SiFramer,
    SiThreedotjs,
    SiElectron,
    SiDocker,
    SiDrizzle,
    SiMui,
    SiGit,
    SiAmazonwebservices,
} from "react-icons/si";
import { GrGraphQl } from "react-icons/gr";
import { TbApi, TbBrandReactNative } from "react-icons/tb";
import { DiRedis } from "react-icons/di";
import HardhatIcon from "./components/icons/HardhatIcon";


export const siteConfig = {
    name: "Daniel Andreas",
    title: "Daniel Andreas | Blockchain & AI Developer",
    alias: "Daniel",
    description:
        "Daniel Andreas is a Blockchain & AI developer with 8+ years of experience building production DeFi systems, smart contracts, AI agents, and backend infrastructure.",
    keywords:
        "Daniel Andreas, blockchain developer, AI developer, DeFi, smart contracts, Solidity, Solana, Ethereum, Web3, AI agents, algorithmic trading",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yuto-kazuma.vercel.app",
    shareImage: "/yuto-share.jpg",
    taglines: [
        "Building production DeFi systems, AI agents, and blockchain infrastructure.",
        "Designing smart contract architecture, protocol reliability, and AI-powered trading systems.",
        "Turning complex blockchain and AI challenges into systems that work under real economic pressure.",
    ],
    titles: ["Blockchain & AI Developer", "AI Agent Engineer", "Smart Contract Engineer"],
    socialLinks: [
        {
            icon: <FaDiscord />,
            url: "discord:daniel_abr7777",
            ariaLabel: "Discord: daniel_abr7777",
        },
        {
            icon: <FaTelegram />,
            url: "https://t.me/daniel_abr777",
            ariaLabel: "Telegram: @daniel_abr777",
        },
    ],
    sections: {
        tableOfContents: [
            {
                id: "about-me",
                label: "ABOUT ME",
            },
            {
                id: "experiences",
                label: "EXPERIENCES",
            },
            {
                id: "projects",
                label: "PROJECTS",
            },
            {
                id: "technologies",
                label: "TECHNOLOGIES",
            },
            // {
            //     id: "blogs",
            //     label: "BLOGS",
            // },
            {
                id: "contact",
                label: "CONTACT",
            },
        ],
        aboutMe: `
            <p style="margin-bottom: 1rem;">
              Hi, I'm Daniel, a <strong>Blockchain & AI developer</strong> with 8+ years of experience building <strong>production DeFi systems</strong>, <strong>smart contracts</strong>, <strong>AI agents</strong>, <strong>LLM-powered tools</strong>, and <strong>backend infrastructure</strong>.
            </p>
            <p style="margin-bottom: 1rem;">
              My work spans <strong>protocol engineering</strong>, <strong>smart contract architecture</strong>, <strong>blockchain indexing</strong>, <strong>AI automation</strong>, <strong>algorithmic trading systems</strong>, and <strong>agent-based workflows</strong>. I focus on shipping reliable <strong>AI and Web3 products</strong> that perform under <strong>real economic pressure</strong>.
            </p>
        `,
        experiences: [
            {
                company: "Ribbitnova",
                position: "Blockchain Engineer",
                duration: "05/2025 - Present",
                url: "https://apps.apple.com/us/app/ribbit-crypto-wallet/id6745737658",
                description:
                    "Built and launched Ribbit, a non-custodial crypto wallet on the Supra blockchain, through a successful App Store release. Worked on wallet creation and import, multi-wallet support, and on-chain asset and transaction viewing, with local key storage and production mobile release workflows for a live iOS wallet.",
            },
            {
                company: "Sakura Chain Solutions",
                position: "Senior Blockchain & AI Engineer",
                duration: "09/2022 - 04/2025",
                description:
                    "Led development of decentralized lending protocols alongside AI-assisted monitoring, anomaly detection, and protocol analytics using Solidity, Ethers.js, and Hardhat. Built LLM-powered internal tooling for smart contract review, automated on-chain risk alerts, and backend pipelines for DeFi data indexing with IPFS/Arweave storage integration.",
            },
            {
                company: "DeFiTankLand",
                position: "Blockchain & AI Engineer",
                duration: "02/2018 - 07/2021",
                description:
                    "Built Web3-enabled interfaces and microservices blockchain backends supporting 4,000+ concurrent users. Integrated NFT metadata pipelines with IPFS, developed AI-assisted asset indexing and player analytics workflows, and automated on-chain guild/asset tracking APIs with Django REST Framework for Ethereum-based game and DeFi products.",
            },
            {
                company: "Tokyo Market Systems Corporation",
                position: "Software Engineer",
                duration: "11/2016 - 12/2017",
                description:
                    "Developed high-performance trading and settlement systems using Python and JavaScript, including data-driven automation for market operations. Contributed to migration from monolith to microservices while collaborating with risk and compliance teams on audit-ready financial systems.",
            },
            {
                company: "Self-Employed",
                position: "Freelance Blockchain & AI Developer",
                duration: "10/2015 - 08/2016",
                description:
                    "Delivered Web3 analytics dashboards, DeFi tooling, and Python-based automation for blockchain data pipelines. Built smart contract interaction backends, early AI-assisted monitoring scripts, and client-facing tools combining on-chain analytics with machine learning for transaction and wallet behavior analysis.",
            },
        ],
        projects: [
            {
                title: "Studio Aurora",
                description:
                    "Studio Aurora is my web agency, delivering premium websites and web applications for clients worldwide. The agency site itself showcases our portfolio, services, and approach - built with Next.js, Tailwind CSS, and Framer Motion for a polished, high-performance experience that reflects the quality we bring to every client project.",
                logo: "/projects/studio-aurora/icon.svg",
                thumbnail: "/projects/studio-aurora/1.png",
                repoLink: "",
                technologies: [
                    {
                        icon: <RiNextjsFill className="text-[#FFF]" />,
                        name: "Next.js",
                    },
                    {
                        icon: <SiTypescript className="text-[#3178C6]" />,
                        name: "TypeScript",
                    },
                    {
                        icon: <RiTailwindCssFill className="text-[#06B6D4]" />,
                        name: "Tailwind CSS",
                    },
                    {
                        icon: <SiFramer className="text-[#0055FF]" />,
                        name: "Framer Motion",
                    },
                    {
                        icon: <SiShadcnui className="text-[#FFF]" />,
                        name: "Shadcn/UI",
                    },
                ],
                link: "https://www.studioaurora.io",
                previewImages: [
                    "/projects/studio-aurora/1.png",
                    "/projects/studio-aurora/2.png",
                    "/projects/studio-aurora/3.png",
                    "/projects/studio-aurora/4.png",
                    "/projects/studio-aurora/5.png",
                    "/projects/studio-aurora/6.png",
                    "/projects/studio-aurora/7.png",
                ],
                previewVideos: [],
            },
            {
                title: "Genzify AI",
                description:
                    "GenZify is an AI-powered tool I developed to transform everyday text into trendy Gen Z-style language. I managed both the front-end design and back-end development, integrating AI functionality for smooth and creative rephrasings. The platform delivers a fun, engaging experience, perfect for anyone looking to add a modern twist to their communication. This project highlights my skills in blending AI with user-centric design to create a playful, interactive web tool.",
                logo: "/projects/genz/genz-logo.webp",
                thumbnail: "/projects/genz/genz-thumbnail.webp",
                repoLink: "https://github.com/yuto-kazuma/genzify-app",
                technologies: [
                    {
                        icon: <RiNextjsFill className="text-[#FFF]" />,
                        name: "Next.js",
                    },
                    {
                        icon: <RiOpenaiFill className="text-[#412991]" />,
                        name: "OpenAI API",
                    },
                    {
                        icon: <RiTailwindCssFill className="text-[#06B6D4]" />,
                        name: "Tailwind CSS",
                    },
                    {
                        icon: <SiTypescript className="text-[#3178C6]" />,
                        name: "TypeScript",
                    },
                    {
                        icon: <SiShadcnui className="text-[#FFF]" />,
                        name: "Shadcn/UI",
                    },
                ],
                link: "https://genzify-app-wine.vercel.app/",
                previewImages: [
                    "/projects/genz/1.webp",
                    "/projects/genz/2.webp",
                    "/projects/genz/3.webp",
                    "/projects/genz/4.webp",
                    "/projects/genz/5.webp",
                ],
                previewVideos: [
                    "https://video-proxy-worker.alvs131313.workers.dev/genz-video-4k/output.m3u8",
                ],
            },
            {
                title: "WhatAboutPets",
                description:
                    "WhatAboutPets is a comprehensive blog and e-commerce platform I built to provide valuable insights into pet care, health, and wellness. Alongside engaging articles, the site features an integrated WooCommerce store, offering a variety of pet-related products. I managed everything from designing the user-friendly interface to implementing SEO strategies and setting up the online shop. This project highlights my expertise in both content-driven sites and e-commerce solutions, creating a complete experience for pet lovers.",
                logo: "/projects/whataboutpets/whataboutpets-logo.webp",
                thumbnail: "/projects/whataboutpets/whataboutpets-thumbnail.webp",
                repoLink: "",
                technologies: [
                    {
                        icon: <RiNextjsFill className="text-[#FFF]" />,
                        name: "Next.js",
                    },
                    {
                        icon: <RiWordpressFill className="text-[#21759B]" />,
                        name: "WordPress",
                    },
                    {
                        icon: <SiTypescript className="text-[#3178C6]" />,
                        name: "TypeScript",
                    },
                    {
                        icon: <RiTailwindCssFill className="text-[#06B6D4]" />,
                        name: "Tailwind CSS",
                    },
                    {
                        icon: <SiShadcnui className="text-[#FFF]" />,
                        name: "Shadcn/UI",
                    },
                    {
                        icon: <GrGraphQl className="text-[#E10098]" />,
                        name: "GraphQL",
                    },
                    {
                        icon: <SiWoocommerce className="text-[#96588A]" />,
                        name: "Woocommerce",
                    },
                ],
                link: "https://whataboutpets.com",
                previewImages: [
                    "/projects/whataboutpets/1.webp",
                    "/projects/whataboutpets/2.webp",
                    "/projects/whataboutpets/3.webp",
                    "/projects/whataboutpets/4.webp",
                    "/projects/whataboutpets/5.webp",
                    "/projects/whataboutpets/6.webp",
                ],
                previewVideos: [
                    "https://video-proxy-worker.alvs131313.workers.dev/whataboutpets-video-4k/output.m3u8",
                ],
            },
            {
                title: "Plaiful - AI Agent Directory",
                description:
                    "Developed for a client, Plaiful is a comprehensive AI agent directory platform built on Next.js. This project involved significant customization of the OpenAlternative codebase to create a dedicated platform for discovering and comparing AI agents focused on the banking and credit union sector. I implemented advanced filtering, search capabilities, and built a modern, intuitive interface for users to easily find AI solutions tailored to their specific needs.",
                logo: "/projects/plaiful/plaiful-logo.webp",
                thumbnail: "/projects/plaiful/plaiful-thumbnail.webp",
                repoLink: "https://github.com/yuto-kazuma/plai",
                technologies: [
                    {
                        icon: <RiNextjsFill className="text-[#FFF]" />,
                        name: "Next.js",
                    },
                    {
                        icon: <SiTypescript className="text-[#3178C6]" />,
                        name: "TypeScript",
                    },
                    {
                        icon: <RiTailwindCssFill className="text-[#06B6D4]" />,
                        name: "Tailwind CSS",
                    },
                    {
                        icon: <SiPrisma className="text-[#2D3748]" />,
                        name: "Prisma",
                    },
                    {
                        icon: <SiSupabase className="text-[#0084d4]" />,
                        name: "Supabase",
                    },
                ],
                link: "https://plai-web.vercel.app/",
                previewImages: [
                    "/projects/plaiful/1.webp",
                    "/projects/plaiful/2.webp",
                    "/projects/plaiful/3.webp",
                    "/projects/plaiful/4.webp",
                    "/projects/plaiful/5.webp",
                    "/projects/plaiful/6.webp",
                ],
                previewVideos: [
                    "https://video-proxy-worker.alvs131313.workers.dev/plaiful-video-4k/output.m3u8",
                ],
            },
            {
                title: "Zambia Casino",
                description:
                    "Built for a client, Zambia Casino is a sleek landing page for an online casino targeting the Zambian market. I designed and developed a responsive, high-performance site that effectively showcases the casino's offerings, promotions, and games. The project emphasizes strong visual elements, fast loading times, and intuitive navigation to optimize user engagement and conversion rates in the competitive online gambling space.",
                logo: "/projects/zambia/zambia-logo.webp",
                thumbnail: "/projects/zambia/zambia-thumbnail.webp",
                repoLink: "",
                technologies: [
                    {
                        icon: <RiNextjsFill className="text-[#FFF]" />,
                        name: "Next.js",
                    },
                    {
                        icon: <SiTypescript className="text-[#3178C6]" />,
                        name: "TypeScript",
                    },
                    {
                        icon: <RiTailwindCssFill className="text-[#06B6D4]" />,
                        name: "Tailwind CSS",
                    },
                    {
                        icon: <SiFramer className="text-[#0055FF]" />,
                        name: "Framer Motion",
                    },
                    {
                        icon: <SiShadcnui className="text-[#FFF]" />,
                        name: "Shadcn/UI",
                    },
                ],
                link: "https://zambia-casino.vercel.app/",
                previewImages: [
                    "/projects/zambia/1.webp",
                    "/projects/zambia/2.webp",
                    "/projects/zambia/3.webp",
                    "/projects/zambia/4.webp",
                    "/projects/zambia/5.webp",
                    "/projects/zambia/6.webp",
                    "/projects/zambia/7.webp",
                ],
                previewVideos: [
                    "https://video-proxy-worker.alvs131313.workers.dev/zambia-video-4k/output.m3u8",
                ],
            },
            {
                title: "Crypto AI Trading Bot",
                description:
                    "Crypto liquidity detection and algorithmic trading bot with order book analysis, stop-loss clusters, and liquidity sweep detection. Supports multi-exchange trading across Binance, Bybit, Kraken, and OKX for quant research, trading signals, and market microstructure analysis.",
                logo: "/logox.png",
                thumbnail: "/Portfolio.png",
                repoLink: "https://github.com/yuto-kazuma/crypto-ai-trading-bot",
                technologies: [
                    {
                        icon: <SiPython className="text-[#339933]" />,
                        name: "Python",
                    },
                    {
                        icon: <RiOpenaiFill className="text-[#412991]" />,
                        name: "AI / ML",
                    },
                    {
                        icon: <SiBinance className="text-[#F3BA2F]" />,
                        name: "Multi-Exchange APIs",
                    },
                ],
                link: "",
                previewImages: [],
                previewVideos: [],
            },
            {
                title: "DApp Node",
                description:
                    "Infrastructure tooling for running and managing blockchain nodes in production environments. Built for developers who need reliable node deployment, monitoring, and operational workflows across decentralized networks.",
                logo: "/logox.png",
                thumbnail: "/Portfolio.png",
                repoLink: "https://github.com/yuto-kazuma/dapp-node",
                technologies: [
                    {
                        icon: <SiDocker className="text-[#2496ED]" />,
                        name: "Docker",
                    },
                    {
                        icon: <SiEthereum className="text-[#3C3C3D]" />,
                        name: "Ethereum",
                    },
                    {
                        icon: <SiGit className="text-[#F05032]" />,
                        name: "DevOps",
                    },
                ],
                link: "",
                previewImages: [],
                previewVideos: [],
            },
            {
                title: "Solana Sniper Bot",
                description:
                    "High-performance Solana trading bot written in Rust for low-latency on-chain execution. Focused on mempool monitoring, transaction routing, and automated trading strategies in the Solana ecosystem.",
                logo: "/logox.png",
                thumbnail: "/Portfolio.png",
                repoLink: "https://github.com/yuto-kazuma/solana-sniper-bot",
                technologies: [
                    {
                        icon: <SiRust className="text-[#DEA584]" />,
                        name: "Rust",
                    },
                    {
                        icon: <SiSolana className="text-[#9945FF]" />,
                        name: "Solana",
                    },
                    {
                        icon: <TbApi className="text-[#FF5733]" />,
                        name: "On-Chain APIs",
                    },
                ],
                link: "",
                previewImages: [],
                previewVideos: [],
            },
            {
                title: "Solidity DeFi",
                description:
                    "Smart contract development for decentralized finance protocols, covering lending, liquidity, and on-chain financial primitives. Built with Solidity, Hardhat, and Ethereum tooling for secure DeFi architecture.",
                logo: "/logox.png",
                thumbnail: "/Portfolio.png",
                repoLink: "https://github.com/yuto-kazuma/solidity-defi",
                technologies: [
                    {
                        icon: <SiSolidity className="text-[#3178C6]" />,
                        name: "Solidity",
                    },
                    {
                        icon: <HardhatIcon />,
                        name: "Hardhat",
                    },
                    {
                        icon: <SiEthers className="text-[#2434D2]" />,
                        name: "Ethers.js",
                    },
                ],
                link: "",
                previewImages: [],
                previewVideos: [],
            },
            {
                title: "Web3 Casino",
                description:
                    "A Web3 casino platform with on-chain game logic and wallet-connected gameplay. Built with TypeScript and modern Web3 tooling for transparent, decentralized gaming experiences.",
                logo: "/logox.png",
                thumbnail: "/Portfolio.png",
                repoLink: "https://github.com/yuto-kazuma/web3-casino",
                technologies: [
                    {
                        icon: <SiTypescript className="text-[#3178C6]" />,
                        name: "TypeScript",
                    },
                    {
                        icon: <SiWeb3Dotjs className="text-[#F16822]" />,
                        name: "Web3.js",
                    },
                    {
                        icon: <SiReact className="text-[#61DAFB]" />,
                        name: "React",
                    },
                ],
                link: "",
                previewImages: [],
                previewVideos: [],
            },
        ],
        technologies: {
            main: [
                {
                    name: "Solidity",
                    icon: <SiSolidity className="text-[#3178C6]" />,
                    description: "Smart contract programming language",
                },
                {
                    name: "Rust",
                    icon: <SiRust className="text-[#DEA584]" />,
                    description: "High-performance Solana and systems tooling",
                },
                {
                    name: "Python",
                    icon: <SiPython className="text-[#339933]" />,
                    description: "AI agents, trading systems, and backend services",
                },
                {
                    name: "OpenAI API",
                    icon: <RiOpenaiFill className="text-[#412991]" />,
                    description: "AI agents and LLM-powered applications",
                },
                {
                    name: "Ethereum",
                    icon: <SiEthereum className="text-[#3C3C3D]" />,
                    description: "Primary blockchain ecosystem",
                },
                {
                    name: "Solana",
                    icon: <SiSolana className="text-[#9945FF]" />,
                    description: "High-throughput on-chain applications",
                },
                {
                    name: "TypeScript",
                    icon: <SiTypescript className="text-[#3178C6]" />,
                    description: "Typed JavaScript for scalable applications",
                },
                {
                    name: "React",
                    icon: <SiReact className="text-[#61DAFB]" />,
                    description: "Web3 and AI product frontends",
                },
                {
                    name: "Node.js",
                    icon: <SiNodedotjs className="text-[#339933]" />,
                    description: "High-performance backend runtime",
                },
                {
                    name: "Docker",
                    icon: <SiDocker className="text-[#2496ED]" />,
                    description: "Containerized deployment workflows",
                },
                {
                    name: "AWS",
                    icon: <SiAmazonwebservices className="text-[#FF9900]" />,
                    description: "Cloud infrastructure and operations",
                },
            ],
            other: [
                {
                    name: "JavaScript",
                    icon: <SiJavascript className="text-[#F7DF1E]" />,
                },
                {
                    name: "Go",
                    icon: <SiGo className="text-[#00ADD8]" />,
                },
                {
                    name: "Rust",
                    icon: <SiRust className="text-[#DEA584]" />,
                },
                {
                    name: "C++",
                    icon: <SiCplusplus className="text-[#00599C]" />,
                },

                {
                    name: "Express.js",
                    icon: <SiExpress className="text-[#FFFFFF]" />,
                },
                {
                    name: "NestJS",
                    icon: <SiNestjs className="text-[#E0234E]" />,
                },
                {
                    name: "Django",
                    icon: <SiDjango className="text-[#092E20]" />,
                },
                {
                    name: "Flask",
                    icon: <SiFlask className="text-[#FFFFFF]" />,
                },
                {
                    name: "Next.js",
                    icon: <SiNextdotjs className="text-[#FFFFFF]" />,
                },
                {
                    name: "MongoDB",
                    icon: <SiMongodb className="text-[#47A248]" />,
                },
                {
                    name: "PostgreSQL",
                    icon: <SiPostgresql className="text-[#336791]" />,
                },
                {
                    name: "Firebase",
                    icon: <SiFirebase className="text-[#FFCA28]" />,
                },
                {
                    name: "Supabase",
                    icon: <SiSupabase className="text-[#0084d4]" />,
                },
                {
                    name: "IPFS",
                    icon: <SiIpfs className="text-[#65C2CB]" />,
                },
                {
                    name: "Arweave",
                    icon: <TbApi className="text-[#FF5733]" />,
                },
                {
                    name: "Binance Smart Chain",
                    icon: <SiBinance className="text-[#F3BA2F]" />,
                },
                {
                    name: "Polygon",
                    icon: <SiPolygon className="text-[#8247E5]" />,
                },
                {
                    name: "Avalanche",
                    icon: <TbApi className="text-[#E84142]" />,
                },
                {
                    name: "Solana",
                    icon: <SiSolana className="text-[#9945FF]" />,
                },
                {
                    name: "Jest",
                    icon: <SiJest className="text-[#F05032]" />,
                },
                {
                    name: "Git",
                    icon: <SiGit className="text-[#F05032]" />,
                },
            ],
        },
    },
};
