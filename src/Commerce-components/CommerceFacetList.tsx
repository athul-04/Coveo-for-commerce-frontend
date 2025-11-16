import React from 'react';
import { useContext } from 'react';
import CommerceEngineContext from '../common/commerceEngineContext';
const CommerceFacetList = () => {
    const commerceEngine = useContext(CommerceEngineContext);
    console.log("Commerce Engine in Facet List",commerceEngine);
    return (
        <div>CommerceFacetList</div>
    )
}

export default CommerceFacetList;