import {buildSearchEngine} from '@coveo/headless';

import { bindCustomContext } from '../utils/customContext';
export async function initializeHeadlessEngine() {
  const engine= buildSearchEngine({
    configuration: {
      organizationId: process.env.REACT_APP_ORGANIZATION_ID!,
      accessToken: process.env.REACT_APP_API_KEY as string,

      search: {
        searchHub: "agilent_search",
      },

      analytics: {
        enabled: true,
      }
    },
  });

  bindCustomContext(engine);

  return engine;
}