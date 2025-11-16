import React, { useEffect } from 'react';
import { initializeCommerceEngine } from '../common/CommerceEngine';
import { CommerceEngine } from "@coveo/headless/commerce";
import CommerceSearchPage from './CommerceSearchPage';
const Products = () => {
    const [commerceEngine, setCommerceEngine] = React.useState< CommerceEngine| null>(null);
    
  useEffect(() => {
        initializeCommerceEngine().then((engine) => {
            console.log("Commerce Engine initialized",engine);
          setCommerceEngine(engine);
        });
      }, []);
    return <>
            {commerceEngine && <>
                <h1>Commerce Engine is initialized</h1>
                <CommerceSearchPage engine={commerceEngine}/>
            </>}
    </>
}

export default Products;