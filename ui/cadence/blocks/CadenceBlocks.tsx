import { Box } from '@chakra-ui/react';
import React from 'react';

import { MOCK_CADENCE_BLOCKS } from 'mocks/cadence/block';
import DataListDisplay from 'ui/shared/DataListDisplay';
import PageTitle from 'ui/shared/Page/PageTitle';

import CadenceBlocksListItem from './CadenceBlocksListItem';
import CadenceBlocksTable from './CadenceBlocksTable';

const CadenceBlocks = () => {
  const data = MOCK_CADENCE_BLOCKS;

  const content = (
    <>
      <Box hideFrom="lg">
        { data.map((item) => (
          <CadenceBlocksListItem key={ item.height } data={ item }/>
        )) }
      </Box>
      <Box hideBelow="lg">
        <CadenceBlocksTable data={ data }/>
      </Box>
    </>
  );

  return (
    <>
      <PageTitle title="Cadence Blocks" withTextAd/>
      <DataListDisplay isError={ false } itemsNum={ data.length } emptyText="There are no blocks.">
        { content }
      </DataListDisplay>
    </>
  );
};

export default CadenceBlocks;
