import Layout from "@/components/layout/Layout";
// import SectionHeader from "@/components/layout/SectionHeader";
import Section1 from "@/components/sections/about/Section1";
import Section2 from "@/components/sections/about/Section2";
import Section3 from "@/components/sections/about/Section3";
import Section4 from "@/components/sections/about/Section4";
export default function About() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        {/* <SectionHeader title="About Us" current="About Us" isGroup={false} linkGroup="" pageGroup="" /> */}

        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
      </Layout>
      
    </>
  );
}
