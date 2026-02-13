import React from 'react';

import type { CadenceBlock } from 'types/api/cadence';

import { TableBody, TableColumnHeader, TableHeaderSticky, TableRoot, TableRow } from 'toolkit/chakra/table';
import CadenceBlocksTableItem from 'ui/cadence/blocks/CadenceBlocksTableItem';

interface Props {
  data: Array<CadenceBlock>;
}

const CadenceBlocksTable = ({ data }: Props) => {
  return (
    <TableRoot minWidth="900px" fontWeight={ 500 }>
      <TableHeaderSticky top={ 80 }>
        <TableRow>
          <TableColumnHeader width="140px">Height</TableColumnHeader>
          <TableColumnHeader width="200px">Block ID</TableColumnHeader>
          <TableColumnHeader width="180px">Timestamp</TableColumnHeader>
          <TableColumnHeader width="100px" isNumeric>Txns</TableColumnHeader>
          <TableColumnHeader width="140px" isNumeric>Gas Used</TableColumnHeader>
          <TableColumnHeader width="140px" isNumeric>Fees</TableColumnHeader>
          <TableColumnHeader width="100px" isNumeric>EVM Txns</TableColumnHeader>
        </TableRow>
      </TableHeaderSticky>
      <TableBody>
        { data.map((item) => (
          <CadenceBlocksTableItem
            key={ item.height }
            data={ item }
          />
        )) }
      </TableBody>
    </TableRoot>
  );
};

export default CadenceBlocksTable;
