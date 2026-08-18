import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/blog/Section1";
// import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        {/* <SectionHeader title="Our Blog" isGroup={false} linkGroup="" pageGroup="" current="Our Blog" /> */}
        <Section1 />
      </Layout>
    </>
  );
}
