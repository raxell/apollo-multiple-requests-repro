import { HttpLink } from "@apollo/client";
import { ApolloClient, InMemoryCache } from "@apollo/client";

export const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://my-iper-mega-super-fake-domain.com/",
  }),
  cache: new InMemoryCache(),
});
