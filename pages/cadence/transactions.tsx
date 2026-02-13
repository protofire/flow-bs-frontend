import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'nextjs/PageNextJs';

const CadenceTransactions = dynamic(() => import('ui/cadence/transactions/CadenceTransactions'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/cadence/transactions">
      <CadenceTransactions/>
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'nextjs/getServerSideProps/main';
