import { Box, Flex, SimpleGrid, Text } from '@chakra-ui/react';
import BigNumber from 'bignumber.js';
import React from 'react';

import { MOCK_CADENCE_BLOCKS } from 'mocks/cadence/block';
import { MOCK_CADENCE_TRANSACTIONS } from 'mocks/cadence/transaction';
import { Heading } from 'toolkit/chakra/heading';
import { Link } from 'toolkit/chakra/link';
import PageTitle from 'ui/shared/Page/PageTitle';

const CadenceOverview = () => {
  const latestBlock = MOCK_CADENCE_BLOCKS[0];
  const totalTxs = MOCK_CADENCE_TRANSACTIONS.length;
  const totalBlocks = MOCK_CADENCE_BLOCKS.length;
  const avgGasUsed = MOCK_CADENCE_BLOCKS
    .reduce((sum, b) => sum.plus(b.gasUsed), BigNumber(0))
    .div(totalBlocks)
    .toFormat(0);

  const stats = [
    { label: 'Latest Block', value: latestBlock.height.toLocaleString() },
    { label: 'Total Transactions', value: totalTxs.toLocaleString() },
    { label: 'Avg Gas per Block', value: avgGasUsed },
    { label: 'Latest Block Fees', value: `${ latestBlock.fees } FLOW` },
  ];

  return (
    <>
      <PageTitle title="Cadence VM Explorer" withTextAd/>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={ 4 } mb={ 8 }>
        { stats.map((stat) => (
          <Box
            key={ stat.label }
            p={ 6 }
            borderRadius="lg"
            borderWidth="1px"
            borderColor="border.divider"
          >
            <Text color="text.secondary" textStyle="sm" mb={ 1 }>{ stat.label }</Text>
            <Text fontWeight={ 700 } textStyle="lg">{ stat.value }</Text>
          </Box>
        )) }
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap={ 6 }>
        <Box>
          <Flex justifyContent="space-between" alignItems="center" mb={ 4 }>
            <Heading as="h2" textStyle="lg" fontWeight={ 600 }>Latest Blocks</Heading>
            <Link href="/cadence/blocks" fontWeight={ 500 }>View all</Link>
          </Flex>
          <Box borderWidth="1px" borderColor="border.divider" borderRadius="lg" overflow="hidden">
            { MOCK_CADENCE_BLOCKS.slice(0, 5).map((block) => (
              <Flex
                key={ block.height }
                justifyContent="space-between"
                alignItems="center"
                p={ 4 }
                borderBottomWidth="1px"
                borderColor="border.divider"
                _last={{ borderBottomWidth: 0 }}
              >
                <Flex flexDir="column">
                  <Link href={ `/cadence/blocks?height=${ block.height }` } fontWeight={ 600 }>
                    #{ block.height.toLocaleString() }
                  </Link>
                  <Text color="text.secondary" textStyle="sm">{ block.transactionCount } txns</Text>
                </Flex>
                <Flex flexDir="column" alignItems="flex-end">
                  <Text textStyle="sm">{ block.fees } FLOW</Text>
                  <Text color="text.secondary" textStyle="sm">
                    { block.evm ? `${ block.evm.transactionCount } EVM txns` : 'No EVM data' }
                  </Text>
                </Flex>
              </Flex>
            )) }
          </Box>
        </Box>

        <Box>
          <Flex justifyContent="space-between" alignItems="center" mb={ 4 }>
            <Heading as="h2" textStyle="lg" fontWeight={ 600 }>Latest Transactions</Heading>
            <Link href="/cadence/transactions" fontWeight={ 500 }>View all</Link>
          </Flex>
          <Box borderWidth="1px" borderColor="border.divider" borderRadius="lg" overflow="hidden">
            { MOCK_CADENCE_TRANSACTIONS.slice(0, 5).map((tx) => (
              <Flex
                key={ tx.hash }
                justifyContent="space-between"
                alignItems="center"
                p={ 4 }
                borderBottomWidth="1px"
                borderColor="border.divider"
                _last={{ borderBottomWidth: 0 }}
              >
                <Flex flexDir="column">
                  <Link href={ `/cadence/transactions?hash=${ tx.hash }` } fontWeight={ 600 }>
                    { `${ tx.hash.slice(0, 10) }...${ tx.hash.slice(-6) }` }
                  </Link>
                  <Flex columnGap={ 1 } textStyle="sm" color="text.secondary">
                    <Text>From</Text>
                    <Link href={ `/cadence/account/${ tx.from }` }>
                      { `${ tx.from.slice(0, 8) }...${ tx.from.slice(-4) }` }
                    </Link>
                  </Flex>
                </Flex>
                <Flex flexDir="column" alignItems="flex-end">
                  <Text textStyle="sm" fontWeight={ 500 }>{ BigNumber(tx.value).toFormat() } FLOW</Text>
                  <Text color="text.secondary" textStyle="sm">Block { tx.blockHeight.toLocaleString() }</Text>
                </Flex>
              </Flex>
            )) }
          </Box>
        </Box>
      </SimpleGrid>
    </>
  );
};

export default CadenceOverview;
