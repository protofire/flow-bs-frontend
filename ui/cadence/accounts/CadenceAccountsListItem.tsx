import { Flex, HStack } from '@chakra-ui/react';
import BigNumber from 'bignumber.js';
import React from 'react';

import type { CadenceAccount } from 'types/api/cadence';

import { Badge } from 'toolkit/chakra/badge';
import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import ListItemMobile from 'ui/shared/ListItemMobile/ListItemMobile';

interface Props {
  item: CadenceAccount;
  index: number;
}

const CadenceAccountsListItem = ({ item, index }: Props) => {
  return (
    <ListItemMobile rowGap={ 3 }>
      <Flex alignItems="center" justifyContent="space-between" w="100%">
        <Flex alignItems="center" columnGap={ 2 } overflow="hidden">
          <Link href={ `/cadence/account/${ item.address }` } fontWeight={ 700 } truncate>
            { item.address }
          </Link>
          { item.isContract && <Badge colorPalette="blue">Contract</Badge> }
        </Flex>
        <Skeleton loading={ false } fontSize="sm" ml="auto" minW={ 6 } color="text.secondary" flexShrink={ 0 }>
          <span>{ index }</span>
        </Skeleton>
      </Flex>
      { item.domains.length > 0 && (
        <Flex gap={ 2 } flexWrap="wrap">
          { item.domains.map((d) => (
            <Badge key={ d.name } colorPalette="purple">{ d.name }</Badge>
          )) }
        </Flex>
      ) }
      <HStack gap={ 3 }>
        <Skeleton loading={ false } fontSize="sm" fontWeight={ 500 } flexShrink={ 0 }>Balance FLOW</Skeleton>
        <Skeleton loading={ false } fontSize="sm" color="text.secondary">
          <span>{ BigNumber(item.balance).dp(4).toFormat() }</span>
        </Skeleton>
      </HStack>
      <HStack gap={ 3 }>
        <Skeleton loading={ false } fontSize="sm" fontWeight={ 500 }>Staked FLOW</Skeleton>
        <Skeleton loading={ false } fontSize="sm" color="text.secondary">
          <span>{ BigNumber(item.stakedBalance).dp(4).toFormat() }</span>
        </Skeleton>
      </HStack>
      <HStack gap={ 3 }>
        <Skeleton loading={ false } fontSize="sm" fontWeight={ 500 }>Vaults</Skeleton>
        <Skeleton loading={ false } fontSize="sm" color="text.secondary">
          <span>{ item.vaults.length }</span>
        </Skeleton>
      </HStack>
    </ListItemMobile>
  );
};

export default React.memo(CadenceAccountsListItem);
