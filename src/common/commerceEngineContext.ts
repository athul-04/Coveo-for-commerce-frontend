import {createContext} from 'react';
import {CommerceEngine} from '@coveo/headless/commerce';


const CommerceEngineContext=createContext<CommerceEngine | null>(null);

export const CommerceEngineProvider=CommerceEngineContext.Provider;

export default CommerceEngineContext;