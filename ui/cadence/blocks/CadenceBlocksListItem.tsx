import { Flex, Text } from '@chakra-ui/react';
import BigNumber from 'bignumber.js';
import React from 'react';

import type { CadenceBlock } from 'types/api/cadence';

import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import ListItemMobile from 'ui/shared/ListItemMobile/ListItemMobile';
import TimeWithTooltip from 'ui/shared/time/TimeWithTooltip';

interface Props {
  data: CadenceBlock;
}

const CadenceBlocksListItem = ({ data }: Props) => {
  return (
    <ListItemMobile rowGap={ 3 }>
      <Flex justifyContent="space-between" w="100%">
        <Skeleton loading={ false } display="inline-block">
          <Link href={ `/cadence/blocks?height=${ data.height }` } fontWeight={ 600 }>
            Block #{ data.height.toLocaleString() }
          </Link>
        </Skeleton>
        <TimeWithTooltip
          timestamp={ data.timestamp }
          enableIncrement={ false }
          color="text.secondary"
          fontWeight={ 400 }
          display="inline-block"
        />
      </Flex>
      <Flex columnGap={ 2 }>
        <Text fontWeight={ 500 } color="text.secondary">ID</Text>
        <Skeleton loading={ false } display="inline-block">
          { `${ data.id.slice(0, 10) }...${ data.id.slice(-8) }` }
        </Skeleton>
      </Flex>
      <Flex justifyContent="space-between" w="100%">
        <Flex columnGap={ 2 }>
          <Text fontWeight={ 500 } color="text.secondary">Txns</Text>
          <Skeleton loading={ false } display="inline-block">{ data.transactionCount }</Skeleton>
        </Flex>
        <Flex columnGap={ 2 }>
          <Text fontWeight={ 500 } color="text.secondary">Gas Used</Text>
          <Skeleton loading={ false } display="inline-block">{ BigNumber(data.gasUsed).toFormat() }</Skeleton>
        </Flex>
      </Flex>
      <Flex justifyContent="space-between" w="100%">
        <Flex columnGap={ 2 }>
          <Text fontWeight={ 500 } color="text.secondary">Fees</Text>
          <Skeleton loading={ false } display="inline-block">{ data.fees } FLOW</Skeleton>
        </Flex>
        { data.evm && (
          <Flex columnGap={ 2 }>
            <Text fontWeight={ 500 } color="text.secondary">EVM Txns</Text>
            <Skeleton loading={ false } display="inline-block">{ data.evm.transactionCount }</Skeleton>
          </Flex>
        ) }
      </Flex>
    </ListItemMobile>
  );
};

export default React.memo(CadenceBlocksListItem);
