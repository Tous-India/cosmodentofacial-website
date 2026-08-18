import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/brochure-pricing/Section1";
// import Section2 from "@/components/sections/schedule-program/Section2";
// import Section3 from "@/components/sections/courses/Section3";
// import Section4 from "@/components/sections/courses/Section4";

import SectionHeader from "@/components/layout/SectionHeader";
export default function BrochurePricing() {
  return (
    <>
            <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        {/* <SectionHeader title="Brochure & Pricing" current="Brochure & Pricing" isGroup={false} linkGroup="" pageGroup="" /> */}
        <Section1 />
        {/* <Section2 /> */}
        {/* <Section3 /> */}
        {/* <Section4 /> */}

      </Layout>
    </>
  );
}
