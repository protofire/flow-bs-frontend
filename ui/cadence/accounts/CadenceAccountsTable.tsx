import React from 'react';

import type { CadenceAccount } from 'types/api/cadence';

import { TableBody, TableColumnHeader, TableHeaderSticky, TableRoot, TableRow } from 'toolkit/chakra/table';

import CadenceAccountsTableItem from './CadenceAccountsTableItem';

interface Props {
  items: Array<CadenceAccount>;
  pageStartIndex: number;
  top: number;
}

const CadenceAccountsTable = ({ items, pageStartIndex, top }: Props) => {
  return (
    <TableRoot>
      <TableHeaderSticky top={ top }>
        <TableRow>
          <TableColumnHeader width="64px">Rank</TableColumnHeader>
          <TableColumnHeader width="50%">Address</TableColumnHeader>
          <TableColumnHeader width="15%" isNumeric>Balance FLOW</TableColumnHeader>
          <TableColumnHeader width="15%" isNumeric>Staked FLOW</TableColumnHeader>
          <TableColumnHeader width="10%" isNumeric>Keys</TableColumnHeader>
          <TableColumnHeader width="10%" isNumeric>Vaults</TableColumnHeader>
        </TableRow>
      </TableHeaderSticky>
      <TableBody>
        { items.map((item, index) => (
          <CadenceAccountsTableItem
            key={ item.address }
            item={ item }
            index={ pageStartIndex + index }
          />
        )) }
      </TableBody>
    </TableRoot>
  );
};

export default CadenceAccountsTable;
