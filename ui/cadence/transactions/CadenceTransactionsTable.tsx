import React from 'react';

import type { CadenceTransaction } from 'types/api/cadence';

import { TableBody, TableColumnHeader, TableHeaderSticky, TableRoot, TableRow } from 'toolkit/chakra/table';
import CadenceTransactionsTableItem from 'ui/cadence/transactions/CadenceTransactionsTableItem';

interface Props {
  data: Array<CadenceTransaction>;
}

const CadenceTransactionsTable = ({ data }: Props) => {
  return (
    <TableRoot minWidth="1100px" fontWeight={ 500 }>
      <TableHeaderSticky top={ 80 }>
        <TableRow>
          <TableColumnHeader width="180px">Tx Hash</TableColumnHeader>
          <TableColumnHeader width="120px">Block</TableColumnHeader>
          <TableColumnHeader width="140px">From</TableColumnHeader>
          <TableColumnHeader width="140px">To</TableColumnHeader>
          <TableColumnHeader width="140px" isNumeric>Value</TableColumnHeader>
          <TableColumnHeader width="100px" isNumeric>Gas Used</TableColumnHeader>
          <TableColumnHeader width="100px">Status</TableColumnHeader>
          <TableColumnHeader width="180px">Timestamp</TableColumnHeader>
        </TableRow>
      </TableHeaderSticky>
      <TableBody>
        { data.map((item) => (
          <CadenceTransactionsTableItem
            key={ item.hash }
            data={ item }
          />
        )) }
      </TableBody>
    </TableRoot>
  );
};

export default CadenceTransactionsTable;
