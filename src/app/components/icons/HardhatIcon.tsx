import type { SVGProps } from "react";

export default function HardhatIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Hardhat"
            {...props}
        >
            <path
                d="M4 14.2C4 9.67 7.67 6 12.2 6h1.57c3.44 0 6.23 2.79 6.23 6.23V16H4v-1.8Z"
                fill="#F7DF1E"
            />
            <path
                d="M8.2 10.1h3.05v4.5H8.2v-4.5Zm3.85 0h3.75v4.5h-3.75v-4.5Z"
                fill="#1A1A1A"
            />
            <path
                d="M4 16h16v1.2a.8.8 0 0 1-.8.8H4.8a.8.8 0 0 1-.8-.8V16Z"
                fill="#1A1A1A"
            />
        </svg>
    );
}
