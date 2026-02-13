import { Box } from '@chakra-ui/react';
import React from 'react';

import { MOCK_CADENCE_TRANSACTIONS } from 'mocks/cadence/transaction';
import DataListDisplay from 'ui/shared/DataListDisplay';
import PageTitle from 'ui/shared/Page/PageTitle';

import CadenceTransactionsListItem from './CadenceTransactionsListItem';
import CadenceTransactionsTable from './CadenceTransactionsTable';

const CadenceTransactions = () => {
  const data = MOCK_CADENCE_TRANSACTIONS;

  const content = (
    <>
      <Box hideFrom="lg">
        { data.map((item) => (
          <CadenceTransactionsListItem key={ item.hash } data={ item }/>
        )) }
      </Box>
      <Box hideBelow="lg">
        <CadenceTransactionsTable data={ data }/>
      </Box>
    </>
  );

  return (
    <>
      <PageTitle title="Cadence Transactions" withTextAd/>
      <DataListDisplay isError={ false } itemsNum={ data.length } emptyText="There are no transactions.">
        { content }
      </DataListDisplay>
    </>
  );
};

export default CadenceTransactions;
