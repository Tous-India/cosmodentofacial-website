import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cosmodentofacial Academy",
    description: "Cosmodentofacial Academy - Empowering Dental Professionals with World-Class Education in Laser Dentistry",
    icons: {
        icon: "/assets/img/logo/fav-logo1.webp",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body suppressHydrationWarning>{children}</body>
        </html>
    );
}
