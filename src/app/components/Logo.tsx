import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../config";

export default function Logo() {
    return (
        <Link className="flex items-center" href="/">
            <Image className="w-7 h-7 mr-2 rounded-md" src="/logox.png" alt={siteConfig.name} width={28} height={28} />
        </Link>
    )
}