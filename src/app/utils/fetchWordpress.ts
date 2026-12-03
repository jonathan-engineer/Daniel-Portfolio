import { TPost } from "./types";

const baseUrl = process.env.WORDPRESS_API_URL?.replace(/\/$/, "");
const appUsername = process.env.WORDPRESS_API_USERNAME;
const appPassword = process.env.WORDPRESS_API_PASSWORD;

const authorizationHeader =
    appUsername && appPassword
        ? `Basic ${Buffer.from(`${appUsername}:${appPassword}`).toString("base64")}`
        : undefined;

export async function fetchHelper(endpoint: string) {
    if (!baseUrl) {
        return null;
    }

    const headers: HeadersInit = {};
    if (authorizationHeader) {
        headers["Authorization"] = authorizationHeader;
    }

    try {
        const res = await fetch(`${baseUrl}/${endpoint}`, { headers });
        if (!res.ok) {
            return null;
        }

        return res.json();
    } catch {
        // Prevent deploy/build failures when WordPress is temporarily unavailable.
        return null;
    }
}

export async function fetchBlogs(): Promise<TPost[]> {
    const blogs = await fetchHelper("wp/v2/posts");
    return Array.isArray(blogs) ? blogs : [];
}

export async function fetchBlog(slug: string) {
    const blog = await fetchHelper(`wp/v2/posts?slug=${slug}&_embed`);
    return Array.isArray(blog) ? blog[0] ?? null : null;
}

