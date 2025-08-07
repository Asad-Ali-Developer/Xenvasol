import { ServicesPageTemplate } from "@/components/templates";
import Head from "next/head";

const page = () => {
  return (
    <div>
      <Head>
        <title>Services | Xenvasol</title>
      </Head>
      <ServicesPageTemplate />
    </div>
  );
};

export default page;
