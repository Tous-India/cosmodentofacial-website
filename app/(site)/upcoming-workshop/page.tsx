import Layout from "@/components/layout/Layout";
import Section2 from "@/components/sections/upcoming-workshop/Section2";
import Section1 from "@/components/sections/upcoming-workshop/Section1";
// import Section3 from "@/components/sections/courses/Section3";

// import SectionHeader from "@/components/layout/SectionHeader";
export default function Workshop() {
  return (
    <>
            <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        {/* <SectionHeader title="Terms And Conditions" current="Terms And Conditions" isGroup={false} linkGroup="" pageGroup="" /> */}
        <Section2 />
        <Section1 />
        {/* <Section3 /> */}
      </Layout>
    </>
  );
}
