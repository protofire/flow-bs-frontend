import { Flex, Text } from '@chakra-ui/react';
import BigNumber from 'bignumber.js';
import React from 'react';

import type { CadenceTransaction } from 'types/api/cadence';

import { Badge } from 'toolkit/chakra/badge';
import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import ListItemMobile from 'ui/shared/ListItemMobile/ListItemMobile';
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

const CadenceTransactionsListItem = ({ data }: Props) => {
  return (
    <ListItemMobile rowGap={ 3 }>
      <Flex justifyContent="space-between" w="100%" alignItems="center">
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/transactions?hash=${ data.hash }` } fontWeight={ 600 }>
            { `${ data.hash.slice(0, 10) }...${ data.hash.slice(-8) }` }
          </Link>
        </Skeleton>
        <Badge colorPalette={ STATUS_COLORS[data.status] }>
          { data.status }
        </Badge>
      </Flex>
      <Flex justifyContent="space-between" w="100%">
        <TimeWithTooltip
          timestamp={ data.timestamp }
          enableIncrement={ false }
          color="text.secondary"
          fontWeight={ 400 }
          display="inline-block"
        />
        <Flex columnGap={ 2 }>
          <Text fontWeight={ 500 } color="text.secondary">Block</Text>
          <Skeleton loading={ false } display="inline-block">
            <Link href={ `/cadence/blocks?height=${ data.blockHeight }` }>
              { data.blockHeight.toLocaleString() }
            </Link>
          </Skeleton>
        </Flex>
      </Flex>
      <Flex columnGap={ 2 }>
        <Text fontWeight={ 500 } color="text.secondary">From</Text>
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/account/${ data.from }` }>
            { data.from }
          </Link>
        </Skeleton>
      </Flex>
      <Flex columnGap={ 2 }>
        <Text fontWeight={ 500 } color="text.secondary">To</Text>
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/account/${ data.to }` }>
            { data.to }
          </Link>
        </Skeleton>
      </Flex>
      <Flex justifyContent="space-between" w="100%">
        <Flex columnGap={ 2 }>
          <Text fontWeight={ 500 } color="text.secondary">Value</Text>
          <Skeleton loading={ false } display="inline-block">{ BigNumber(data.value).toFormat() } FLOW</Skeleton>
        </Flex>
        <Flex columnGap={ 2 }>
          <Text fontWeight={ 500 } color="text.secondary">Gas</Text>
          <Skeleton loading={ false } display="inline-block">{ BigNumber(data.gasUsed).toFormat() }</Skeleton>
        </Flex>
      </Flex>
    </ListItemMobile>
  );
};

export default React.memo(CadenceTransactionsListItem);
