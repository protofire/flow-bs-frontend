import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'nextjs/PageNextJs';

const CadenceBlocks = dynamic(() => import('ui/cadence/blocks/CadenceBlocks'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/cadence/blocks">
      <CadenceBlocks/>
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'nextjs/getServerSideProps/main';
