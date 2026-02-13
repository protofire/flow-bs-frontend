import BigNumber from 'bignumber.js';
import React from 'react';

import type { CadenceTransaction } from 'types/api/cadence';

import { Badge } from 'toolkit/chakra/badge';
import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { TableCell, TableRow } from 'toolkit/chakra/table';
import TimeWithTooltip from 'ui/shared/time/TimeWithTooltip';

interface Props {
  data: CadenceTransaction;
}

const STATUS_COLORS = {
  sealed: 'green',
  finalized: 'blue',
  executed: 'yellow',
  expired: 'red',
} as const;

const CadenceTransactionsTableItem = ({ data }: Props) => {
  return (
    <TableRow>
      <TableCell>
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/transactions?hash=${ data.hash }` } fontWeight={ 600 }>
            { `${ data.hash.slice(0, 10) }...${ data.hash.slice(-8) }` }
          </Link>
        </Skeleton>
      </TableCell>
      <TableCell>
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/blocks?height=${ data.blockHeight }` }>
            { data.blockHeight.toLocaleString() }
          </Link>
        </Skeleton>
      </TableCell>
      <TableCell>
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/account/${ data.from }` }>
            { `${ data.from.slice(0, 8) }...${ data.from.slice(-4) }` }
          </Link>
        </Skeleton>
      </TableCell>
      <TableCell>
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/account/${ data.to }` }>
            { `${ data.to.slice(0, 8) }...${ data.to.slice(-4) }` }
          </Link>
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block">
          { BigNumber(data.value).toFormat() } FLOW
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block">
          { BigNumber(data.gasUsed).toFormat() }
        </Skeleton>
      </TableCell>
      <TableCell>
        <Badge colorPalette={ STATUS_COLORS[data.status] }>
          { data.status }
        </Badge>
      </TableCell>
      <TableCell>
        <TimeWithTooltip
          timestamp={ data.timestamp }
          enableIncrement={ false }
          color="text.secondary"
          fontWeight={ 400 }
          display="inline-block"
        />
      </TableCell>
    </TableRow>
  );
};

export default React.memo(CadenceTransactionsTableItem);
