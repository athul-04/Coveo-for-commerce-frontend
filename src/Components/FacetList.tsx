import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Facet from './Facet';
import EngineContext from '../common/engineContext';
import { CategoryFacet } from './category-facet';
import { buildCategoryFacet, CategoryFacetOptions } from '@coveo/headless';
import { useContext, useEffect, useMemo, useState } from 'react';

const FacetList = () => {
  const engine = useContext(EngineContext)!;

  const options: CategoryFacetOptions = {
    field: 'ec_applications_and_industries',
    delimitingCharacter: '|',
    facetId: 'ec_applications_and_industries',
  };

  const controller = useMemo(
    () => buildCategoryFacet(engine, { options }),
    [engine]
  );

  const [, forceUpdate] = useState({});

  useEffect(() => {
    const unsubscribe = controller.subscribe(() => {
      forceUpdate({});
    });

    return () => unsubscribe();
  }, [controller]);

  console.log('Controller state', controller.state);

  return (
    <Box>
      <Box px={1} pb={1}>
        <Typography variant="overline">Refine By</Typography>

        <Facet field="ec_applications_and_industries" title="Object Type" />
        <Facet field="filetype" title="File Type" />
        <Facet field="author" title="Author" />

        <CategoryFacet controller={controller} />
      </Box>
    </Box>
  );
};

export default FacetList;