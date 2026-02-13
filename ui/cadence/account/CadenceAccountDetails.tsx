// eslint-disable-next-line no-restricted-imports
import { Box, Flex, Image, SimpleGrid, Text } from '@chakra-ui/react';
import BigNumber from 'bignumber.js';
import { useRouter } from 'next/router';
import React from 'react';

import type { CadenceAccount } from 'types/api/cadence';

import getQueryParamString from 'lib/router/getQueryParamString';
import { MOCK_CADENCE_ACCOUNTS } from 'mocks/cadence/account';
import { Badge } from 'toolkit/chakra/badge';
import { Heading } from 'toolkit/chakra/heading';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { TableBody, TableColumnHeader, TableRoot, TableRow, TableCell } from 'toolkit/chakra/table';
import * as DetailedInfo from 'ui/shared/DetailedInfo/DetailedInfo';
import PageTitle from 'ui/shared/Page/PageTitle';

function formatStorage(bytes: number): string {
  if (bytes >= 1_048_576) {
    return `${ (bytes / 1_048_576).toFixed(2) } MB`;
  }
  if (bytes >= 1024) {
    return `${ (bytes / 1024).toFixed(2) } KB`;
  }
  return `${ bytes } B`;
}

const CadenceAccountDetails = () => {
  const router = useRouter();
  const address = getQueryParamString(router.query.address);

  const account: CadenceAccount | undefined = MOCK_CADENCE_ACCOUNTS.find((a) => a.address === address);

  if (!account) {
    return (
      <>
        <PageTitle title={ `Cadence Account ${ address }` }/>
        <Text>
          Account not found in mock data. Try one of: { MOCK_CADENCE_ACCOUNTS.map((a) => a.address).join(', ') }
        </Text>
      </>
    );
  }

  const storageUsedPercent = ((account.storageUsed / account.storageCapacity) * 100).toFixed(1);

  return (
    <>
      <PageTitle
        title={ `Cadence Account ${ account.address }` }
        afterTitle={ (
          <>
            { account.isContract && (
              <Badge colorPalette="blue" ml={ 2 }>
                Contract
              </Badge>
            ) }
            { account.domains.map((d) => (
              <Badge key={ d.name } colorPalette="purple" ml={ 2 }>
                { d.name }
              </Badge>
            )) }
          </>
        ) }
      />

      <Heading as="h2" textStyle="lg" fontWeight={ 600 } mb={ 4 }>
        Overview
      </Heading>
      <DetailedInfo.Container mb={ 8 }>
        <DetailedInfo.ItemLabel hint="The Cadence address of this account">Address</DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <Skeleton loading={ false }>{ account.address }</Skeleton>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel hint="FLOW token balance">Flow Balance</DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <Skeleton loading={ false }>{ BigNumber(account.balance).toFormat() } FLOW</Skeleton>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel hint="Amount of FLOW tokens staked">Staked Balance</DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <Skeleton loading={ false }>{ BigNumber(account.stakedBalance).toFormat() } FLOW</Skeleton>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel hint="Amount of FLOW tokens delegated">Delegated Balance</DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <Skeleton loading={ false }>{ BigNumber(account.delegatedBalance).toFormat() } FLOW</Skeleton>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemDivider/>

        <DetailedInfo.ItemLabel hint="Storage used by this account">Storage Used</DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <Skeleton loading={ false }>
            { formatStorage(account.storageUsed) } / { formatStorage(account.storageCapacity) } ({ storageUsedPercent }%)
          </Skeleton>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel hint="Date this account was created">Created</DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <Skeleton loading={ false }>
            { new Date(account.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            }) }
          </Skeleton>
        </DetailedInfo.ItemValue>
      </DetailedInfo.Container>

      <Heading as="h2" textStyle="lg" fontWeight={ 600 } mb={ 4 }>
        Keys ({ account.keys.length })
      </Heading>
      <Box mb={ 8 } overflowX="auto">
        <TableRoot minWidth="700px" fontWeight={ 500 }>
          { /* <TableHeaderSticky top={ 80 }> */ }
          <TableRow>
            <TableColumnHeader width="80px">Index</TableColumnHeader>
            <TableColumnHeader>Public Key</TableColumnHeader>
            <TableColumnHeader width="140px">Sign Algorithm</TableColumnHeader>
            <TableColumnHeader width="120px">Hash Algorithm</TableColumnHeader>
            <TableColumnHeader width="80px" isNumeric>
              Weight
            </TableColumnHeader>
            <TableColumnHeader width="100px">Status</TableColumnHeader>
          </TableRow>
          { /* </TableHeaderSticky> */ }
          <TableBody>
            { account.keys.map((key) => (
              <TableRow key={ key.index }>
                <TableCell>{ key.index }</TableCell>
                <TableCell>
                  <Skeleton loading={ false } display="inline-block">
                    { `${ key.publicKey.slice(0, 16) }...${ key.publicKey.slice(-12) }` }
                  </Skeleton>
                </TableCell>
                <TableCell>{ key.signAlgo }</TableCell>
                <TableCell>{ key.hashAlgo }</TableCell>
                <TableCell isNumeric>{ key.weight }</TableCell>
                <TableCell>
                  <Badge colorPalette={ key.revoked ? 'red' : 'green' }>{ key.revoked ? 'Revoked' : 'Active' }</Badge>
                </TableCell>
              </TableRow>
            )) }
          </TableBody>
        </TableRoot>
      </Box>

      <Heading as="h2" textStyle="lg" fontWeight={ 600 } mb={ 4 }>
        Token Vaults ({ account.vaults.length })
      </Heading>
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={ 4 } mb={ 8 }>
        { account.vaults.map((vault) => (
          <Box key={ vault.symbol } p={ 5 } borderRadius="lg" borderWidth="1px" borderColor="border.divider">
            <Flex alignItems="center" mb={ 3 } columnGap={ 3 }>
              { vault.logo && <Image src={ vault.logo } alt={ vault.symbol } boxSize={ 8 } borderRadius="full"/> }
              <Flex flexDir="column">
                <Text fontWeight={ 600 }>{ vault.name }</Text>
                <Text color="text.secondary" textStyle="sm">
                  { vault.symbol }
                </Text>
              </Flex>
            </Flex>
            <Text fontWeight={ 500 } textStyle="lg">
              { BigNumber(vault.balance).toFormat() }
            </Text>
          </Box>
        )) }
      </SimpleGrid>

      { account.domains.length > 0 && (
        <>
          <Heading as="h2" textStyle="lg" fontWeight={ 600 } mb={ 4 }>
            Domains
          </Heading>
          <Flex gap={ 3 } flexWrap="wrap">
            { account.domains.map((domain) => (
              <Badge key={ domain.name } colorPalette="purple" p={ 2 } textStyle="sm">
                { domain.name } ({ domain.type })
              </Badge>
            )) }
          </Flex>
        </>
      ) }
    </>
  );
};

export default CadenceAccountDetails;
