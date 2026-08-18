import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/terms-conditions/Section1";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Terms And Conditions" current="Terms And Conditions" isGroup={false} linkGroup="" pageGroup="" />
        <Section1 />
      </Layout>
    </>
  );
}
