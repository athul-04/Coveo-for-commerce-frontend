import { buildCommerceEngine } from "@coveo/headless/commerce";
const getEndpointToLocalServer = () => {
  if (!process.env.REACT_APP_SERVER_PORT) {
    throw new Error('Undefined "REACT_APP_SERVER_PORT" environment variable');
  }
  const port = process.env.REACT_APP_SERVER_PORT;
  const pathname = '/commerce-token';
  return `http://localhost:3001${pathname}`;
};

const getTokenEndpoint = () => {
  return process.env.REACT_APP_TOKEN_ENDPOINT || getEndpointToLocalServer();
};

export async function getSearchToken() {
  const res = await fetch(getTokenEndpoint());
  const {token} = await res.json();
  return token;
}

export async function initializeCommerceEngine() {
    return buildCommerceEngine({
        configuration: {
            analytics: {
                enabled: true,
                trackingId: "global"
            },
            accessToken: await getSearchToken(),
            renewAccessToken: getSearchToken,
            organizationId: process.env.REACT_APP_ORGANIZATION_ID!,
            context: {
                language: "en",
                country: "US",
                currency: "USD",
                view: {
                    url: window.location.href
                }
            }
        }
    });
}
