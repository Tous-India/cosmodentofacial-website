import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/orthodontics/Section1";
import Section2 from "@/components/sections/orthodontics/Section2";
import Section3 from "@/components/sections/orthodontics/Section3";
import Section4 from "@/components/sections/orthodontics/Section4";
import Section5 from "@/components/sections/orthodontics/Section5";
import Section6 from "@/components/sections/orthodontics/Section6";
import Section7 from "@/components/sections/orthodontics/Section7";
import { orthoFaqs } from "@/components/sections/orthodontics/orthoFaqs";

export const metadata = {
    title: "Orthodontics Shadow Programme (12 Months) | Hands-On Training | Cosmodentofacial Academy",
    description:
        "A 12-month Orthodontics Shadow Programme for dentists — lectures, hands-on exercises on models, and live patient demonstrations covering bonding, wire bending, cephalometrics, case correction, and retention.",
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: orthoFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
        },
    })),
};

const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Orthodontics Shadow Programme",
    description:
        "A 12-month Orthodontics Shadow Programme combining clinical lectures, hands-on exercises on models, and live patient demonstrations — covering diagnosis, bonding, cephalometrics, wire bending, case correction, and retention, across 6 total cases.",
    provider: {
        "@type": "Organization",
        name: "Cosmodentofacial Academy",
        sameAs: "https://cosmodentofacial.com",
    },
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://cosmodentofacial.com/",
        },
        {
            "@type": "ListItem",
            position: 2,
            name: "Orthodontics Shadow Programme",
            item: "https://cosmodentofacial.com/orthodontics",
        },
    ],
};

export default function OrthodonticsPage() {
    return (
        <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <Section1 />
            <Section2 />
            <Section3 />
            <Section7 />
            <Section4 />
            <Section6 />
            <Section5 />
        </Layout>
    );
}
