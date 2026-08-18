// Standalone landing pages: these carry their own header, footer and stylesheet,
// so they deliberately skip the main site's global CSS and Layout chrome.
export default function LandingLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <>{children}</>;
}
