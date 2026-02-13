import { Box } from '@chakra-ui/react';
import React from 'react';

import { MOCK_CADENCE_ACCOUNTS } from 'mocks/cadence/account';
import DataListDisplay from 'ui/shared/DataListDisplay';
import PageTitle from 'ui/shared/Page/PageTitle';

import CadenceAccountsListItem from './CadenceAccountsListItem';
import CadenceAccountsTable from './CadenceAccountsTable';

const CadenceAccounts = () => {
  const data = MOCK_CADENCE_ACCOUNTS;

  const content = (
    <>
      <Box hideBelow="lg">
        <CadenceAccountsTable
          top={ 0 }
          items={ data }
          pageStartIndex={ 1 }
        />
      </Box>
      <Box hideFrom="lg">
        { data.map((item, index) => (
          <CadenceAccountsListItem
            key={ item.address }
            item={ item }
            index={ index + 1 }
          />
        )) }
      </Box>
    </>
  );

  return (
    <>
      <PageTitle title="Top Cadence Accounts" withTextAd/>
      <DataListDisplay
        isError={ false }
        itemsNum={ data.length }
        emptyText="There are no accounts."
      >
        { content }
      </DataListDisplay>
    </>
  );
};

export default CadenceAccounts;
