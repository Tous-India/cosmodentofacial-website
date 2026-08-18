import Layout from "@/components/layout/Layout";
// import SectionHeader from "@/components/layout/SectionHeader";
import Section2 from "@/components/sections/contact/Section2";
import Section1 from "@/components/sections/contact/Section1";
// import Section3 from "@/components/sections/contact/Section3";
export default function Contact() {
   return (
    <>
      <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        {/* <SectionHeader title="Contact Us" current="Contact Us" isGroup={false} linkGroup="" pageGroup="" /> */}
        <Section2 />
        <Section1 />
        
        {/* <Section3 /> */}
        {/* <Section4 /> */}
      </Layout>
      
    </>
  );
}
