import { TeamPageTemplate } from "@/components/templates";
import Head from "next/head";

const page = () => {
  return (
    <div>
      <Head>
        <title>
          Team | Xenvasol
        </title>
      </Head>
      <TeamPageTemplate />
    </div>
  );
};

export default page;
