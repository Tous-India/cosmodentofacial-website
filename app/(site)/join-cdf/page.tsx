import Layout from "@/components/layout/Layout";
import Section5 from "@/components/sections/join-cdf/Section5";
import Section1 from "@/components/sections/join-cdf/Section1";
import Section2 from "@/components/sections/join-cdf/Section2";
import Section3 from "@/components/sections/join-cdf/Section3";
import Section4 from "@/components/sections/about/Section4";


// import SectionHeader from "@/components/layout/SectionHeader";
export default function JoinCdf() {
  return (
    <>
            <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        {/* <SectionHeader title="Terms And Conditions" current="Terms And Conditions" isGroup={false} linkGroup="" pageGroup="" /> */}
        <Section5 />
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        
      </Layout>
    </>
  );
}
