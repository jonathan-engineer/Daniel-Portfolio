import he from "he";

export const DISCORD_HANDLE_PREFIX = "discord:";

export function getSocialLinkProps(url: string) {
    if (url.startsWith(DISCORD_HANDLE_PREFIX)) {
        const handle = url.slice(DISCORD_HANDLE_PREFIX.length);
        return { href: "#", handle, copyOnClick: true as const };
    }
    return { href: url, copyOnClick: false as const, handle: undefined };
}

export function formatDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export function stripHtmlAndDecode(html: string): string {
    // Remove HTML tags (Server-safe)
    const textWithoutTags = html.replace(/<[^>]*>?/g, '');
    // Decode HTML entities
    return he.decode(textWithoutTags);
}