import BigNumber from 'bignumber.js';
import React from 'react';

import type { CadenceBlock } from 'types/api/cadence';

import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { TableCell, TableRow } from 'toolkit/chakra/table';
import TimeWithTooltip from 'ui/shared/time/TimeWithTooltip';

interface Props {
  data: CadenceBlock;
}

const CadenceBlocksTableItem = ({ data }: Props) => {
  return (
    <TableRow>
      <TableCell>
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/blocks?height=${ data.height }` } fontWeight={ 600 }>
            { data.height.toLocaleString() }
          </Link>
        </Skeleton>
      </TableCell>
      <TableCell>
        <Skeleton loading={ false } display="inline-block">
          { `${ data.id.slice(0, 10) }...${ data.id.slice(-8) }` }
        </Skeleton>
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
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block">
          { data.transactionCount }
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block">
          { BigNumber(data.gasUsed).toFormat() }
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block">
          { data.fees } FLOW
        </Skeleton>
      </TableCell>
      <TableCell isNumeric>
        <Skeleton loading={ false } display="inline-block">
          { data.evm ? data.evm.transactionCount : '-' }
        </Skeleton>
      </TableCell>
    </TableRow>
  );
};

export default React.memo(CadenceBlocksTableItem);
