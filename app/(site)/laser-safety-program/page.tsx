import Layout from "@/components/layout/Layout";
import Section3 from "@/components/sections/laser-safety-program/Section3";
import Section1 from "@/components/sections/laser-safety-program/Section1";
import Section2 from "@/components/sections/laser-safety-program/Section2";

// import Section4 from "@/components/sections/laser-safety-program/Section4";
// import Section5 from "@/components/sections/laser-safety-program/Section5";

// import SectionHeader from "@/components/layout/SectionHeader";
export default function LaserSafetyProgram() {
  return (
    <>
            <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        {/* <SectionHeader title="Terms And Conditions" current="Terms And Conditions" isGroup={false} linkGroup="" pageGroup="" /> */}
        <Section3 />
        <Section1 />
        <Section2 />
        
        {/* <Section4 /> */}
        {/* <Section5 /> */}
      </Layout>
    </>
  );
}
