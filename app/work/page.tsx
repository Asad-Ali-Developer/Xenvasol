import { WorkPageTemplate } from "@/components/templates";
import Head from "next/head";

const page = () => {
  return (
    <div>
      <Head>
        <title>Work | Xenvasol</title>
      </Head>
      <WorkPageTemplate />
    </div>
  );
};

export default page;
