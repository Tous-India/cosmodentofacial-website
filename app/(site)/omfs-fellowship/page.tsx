import Layout from "@/components/layout/Layout";
import SectionHero from "@/components/sections/omfs-fellowship/SectionHero";
import SectionMain from "@/components/sections/omfs-fellowship/SectionMain";

export const metadata = {
    title: "OMFS Fellowship | Cosmodentofacial Academy",
    description:
        "The Comprehensive Fellowship in Oral & Maxillofacial Trauma — a dual-phase, career-accelerating blueprint from basic incisions to advanced virtual 3D surgical planning.",
};

export default function OmfsFellowshipPage() {
    return (
        <Layout
            headerStyle={2}
            footerStyle={2}
            offcanvas_bg="vl-offcanvas-bg-2"
            offcanvas_menu="vl-offcanvas-menu-2"
            offcanvas_social="vl-offcanvas-social-2"
        >
            <SectionHero />
            <SectionMain />
        </Layout>
    );
}
