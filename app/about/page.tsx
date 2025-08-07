import { AboutPageTemplate } from "@/components/templates";
import Head from "next/head";

const page = () => {
  return (
    <div>
      <Head>
        <title>About | Xenvasol</title>
      </Head>
      <AboutPageTemplate />
    </div>
  );
};

export default page;
