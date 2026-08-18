import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/dr-hitinder-jeet-pal/Section1";
import Section2 from "@/components/sections/dr-hitinder-jeet-pal/Section2";
import Section3 from "@/components/sections/dr-hitinder-jeet-pal/Section3";
import Section4 from "@/components/sections/dr-hitinder-jeet-pal/Section4";

export const metadata = {
    title: "Dr. Hitinder Jeet Pal | Cosmodentofacial Academy",
    description:
        "Dr. Hitinder Jeet Pal, M.B.B.S, DLO, DNB (ENT) — an ENT and Head & Neck surgeon with 15 years of experience in advanced head and neck onco & skull base surgeries and facial plastic surgeries.",
};

export default function DrHitinderJeetPalPage() {
    return (
        <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
            <Section1 />
            <Section2 />
            <Section3 />
            <Section4 />
        </Layout>
    );
}
