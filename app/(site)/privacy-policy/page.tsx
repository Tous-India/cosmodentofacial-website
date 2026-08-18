import Layout from "@/components/layout/Layout";
import SectionHeader from "@/components/layout/SectionHeader";
import Section1 from "@/components/sections/privacy-policy/Section1";
// import Section1Service from "@/components/sections/about/Section1";
// import Section2 from "@/components/sections/service/Section2";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Privacy Policy" current="Privacy Policy" isGroup={false} linkGroup="" pageGroup="" />
        <Section1 />
        {/* <Section1Service background="vl-off-white-bg" /> */}
        {/* <Section2 /> */}
      </Layout>
    </>
  );
}
