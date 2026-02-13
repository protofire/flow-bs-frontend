import BigNumber from 'bignumber.js';
import React from 'react';

import type { CadenceAccount } from 'types/api/cadence';

import { Badge } from 'toolkit/chakra/badge';
import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { TableCell, TableRow } from 'toolkit/chakra/table';

interface Props {
  item: CadenceAccount;
  index: number;
}

const CadenceAccountsTableItem = ({ item, index }: Props) => {
  return (
    <TableRow>
      <TableCell>
        <Skeleton loading={ false } display="inline-block" minW={ 6 } lineHeight="24px">
          { index }
        </Skeleton>
      </TableCell>
      <TableCell>
        <Link href={ `/cadence/account/${ item.address }` } fontWeight={ 700 }>
          { item.address }
        </Link>
        { item.isContract && <Badge colorPalette="blue" ml={ 2 }>Contract</Badge> }
        { item.domains.map((d) => (
          <Badge key={ d.name } colorPalette="purple" ml={ 2 }>{ d.name }</Badge>
        )) }
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block" lineHeight="24px">
          { BigNumber(item.balance).dp(4).toFormat() }
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block" lineHeight="24px">
          { BigNumber(item.stakedBalance).dp(4).toFormat() }
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block" lineHeight="24px">
          { item.keys.length }
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block" lineHeight="24px">
          { item.vaults.length }
        </Skeleton>
      </TableCell>
    </TableRow>
  );
};

export default React.memo(CadenceAccountsTableItem);
