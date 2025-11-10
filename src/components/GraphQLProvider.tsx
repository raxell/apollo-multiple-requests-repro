"use client";

import { client } from "@/clients/apollo";
import { ApolloProvider } from "@apollo/client/react";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export const GraphQLProvider = ({ children }: Props) => {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};
