import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'nextjs/PageNextJs';

const CadenceOverview = dynamic(() => import('ui/cadence/CadenceOverview'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/cadence">
      <CadenceOverview/>
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'nextjs/getServerSideProps/main';
