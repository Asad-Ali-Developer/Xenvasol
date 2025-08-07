import { HomePageTemplate } from "@/components/templates";
import Head from "next/head";
import React from "react";

const page = () => {
  return (
    <div>
      <Head>
        <title>Xenvasol</title>
      </Head>
      <HomePageTemplate />
    </div>
  );
};

export default page;
