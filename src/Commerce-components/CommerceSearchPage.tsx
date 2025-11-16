import { buildSearch, CommerceEngine } from "@coveo/headless/commerce";
import React, { useEffect } from "react";
import { CommerceEngineProvider } from "../common/commerceEngineContext";
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import CommerceSearchBox from "./CommerceSearchBox";
import CommerceFacetList from "./CommerceFacetList";
import CommerceQuerySummary from "./CommerceQuerySummary";
import CommerceSort from "./CommerceSort";
import CommerceResultList from "./CommerceResultList";
import CommercePager from "./CommercePager";
import CommerceResultsPerPage from "./CommerceResultsPerPage";

interface ICommerceSearchPageProps {
    engine: CommerceEngine;
}


const CommerceSearchPage:React.FunctionComponent<ICommerceSearchPageProps> = (props) => {
    const {engine} = props;
    const search=buildSearch(engine);
    useEffect(()=>{
        console.log(engine);
        search.executeFirstSearch();
    },[])
  return (
    <CommerceEngineProvider value={engine}>
        <Container maxWidth="lg">
        <Grid container justifyContent="center">
          <Grid item md={8}>
            <CommerceSearchBox />
          </Grid>
        </Grid>

        <Box my={4}>
          <Grid container>
            <Grid item md={3} sm={12}>
              <CommerceFacetList />
            </Grid>
            <Grid item md={9} sm={12}>
              <Box pl={3}>
                <Grid container alignItems="flex-end">
                  <Grid item md={10}>
                    <CommerceQuerySummary />
                  </Grid>
                  <Grid item md={2}>
                    <CommerceSort />
                  </Grid>
                </Grid>
                <CommerceResultList />
              </Box>
              <Box my={4}>
                <Grid container>
                  <Grid item md={6}>
                    <CommercePager />
                  </Grid>
                  <Grid item md={6}>
                    <CommerceResultsPerPage />
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </CommerceEngineProvider>
  );
}

export default CommerceSearchPage;