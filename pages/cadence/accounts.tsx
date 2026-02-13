import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'nextjs/PageNextJs';

const CadenceAccounts = dynamic(() => import('ui/cadence/accounts/CadenceAccounts'), { ssr: false });

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/cadence/accounts">
      <CadenceAccounts/>
    </PageNextJs>
  );
};

export default Page;

export { base as getServerSideProps } from 'nextjs/getServerSideProps/main';
