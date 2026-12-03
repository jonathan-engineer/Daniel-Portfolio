import BlogContent from "@/app/components/BlogContent";
import BlogHeader from "@/app/components/BlogHeader";
import { fetchBlog } from "@/app/utils/fetchWordpress";
import { createHighlighter } from "shiki";
import { JSDOM } from "jsdom";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { stripHtmlAndDecode } from "@/app/utils/helpers";
import Footer from "@/app/components/Footer";
import SocialIcons from "@/app/components/SocialIcons";
import OpenToWorkBanner from "@/app/components/OpenToWorkBanner";
import { siteConfig } from "@/app/config";

type TProps = {
    params: Promise<{
        slug: string;
    }>;
};

export async function generateMetadata(props: TProps): Promise<Metadata> {
    const params = await props.params;
    const blog = await fetchBlog(params.slug);
    if (!blog) {
        return {
            title: `Blog not found - ${siteConfig.name}`,
            description: "The requested blog post could not be found.",
        };
    }

    const description = stripHtmlAndDecode(blog.excerpt.rendered);
    return {
        title: `${blog.title.rendered} - ${siteConfig.name}`,
        description,
        keywords:
            blog.title.rendered +
            ", " +
            blog._embedded["wp:term"][1].map((tag: any) => tag.name).join(", "),
        alternates: {
            canonical: `${siteConfig.url}/blogs/${blog.slug}`,
        },
        openGraph: {
            title: `${blog.title.rendered} - ${siteConfig.name}`,
            description,
            url: `${siteConfig.url}/blogs/${blog.slug}`,
            type: "article",
            siteName: siteConfig.name,
            images: [
                {
                    url: siteConfig.shareImage,
                    width: 1200,
                    height: 630,
                    alt: `${siteConfig.name} Portfolio`,
                },
            ],
        },
    };
}

export default async function BlogPage(props: TProps) {
    const params = await props.params;
    const blog = await fetchBlog(params.slug);
    if (!blog) {
        notFound();
    }

    // Function to highlight code blocks
    const highlightCodeBlocks = async (htmlContent: string) => {
        const highlighter = await createHighlighter({
            langs: ["javascript"],
            themes: ["ayu-dark"],
        });
        const dom = new JSDOM(htmlContent);
        const document = dom.window.document;

        const blocks = Array.from(document.querySelectorAll("pre code"));
        await Promise.all(
            blocks.map(async (block: any) => {
                block.innerHTML = block.innerHTML.replaceAll("<br>", "\n");
                const content = block.textContent;

                const highlighted = await highlighter.codeToHtml(
                    content || "",
                    {
                        lang: "javascript",
                        theme: "ayu-dark",
                    }
                );
                block.parentElement.innerHTML = highlighted;
            })
        );

        // Dispose of the highlighter
        highlighter.dispose();

        return document.body.innerHTML;
    };

    // Preprocess the content to highlight code blocks
    const highlightedContent = await highlightCodeBlocks(blog.content.rendered);

    return (
        <div className="w-full flex justify-center">
            <main className="w-full min-h-screen max-w-[800px] p-2">
                <BlogHeader />
                {blog && (
                    <BlogContent blog={blog} content={highlightedContent} />
                )}
                <Footer noAnimate />
                <SocialIcons noAnimate />
                <OpenToWorkBanner />
            </main>
        </div>
    );
}
