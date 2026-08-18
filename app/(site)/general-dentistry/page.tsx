import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/general-dentistry/Section1";
import Section2 from "@/components/sections/general-dentistry/Section2";
export default function Index2() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2} offcanvas_bg="vl-offcanvas-bg-2" offcanvas_menu="vl-offcanvas-menu-2" offcanvas_social="vl-offcanvas-social-2">
        <Section1 />
        <Section2 />
      </Layout>
    </>
  );
}
