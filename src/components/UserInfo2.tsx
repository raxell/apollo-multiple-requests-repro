import React, { Suspense } from "react";
import { gql, TypedDocumentNode } from "@apollo/client";
import { useSuspenseQuery } from "@apollo/client/react";
import { ErrorBoundary } from "react-error-boundary";

export type UserInfo2Query = {
  me: {
    id: string;
    email: string;
  };
};

const QUERY: TypedDocumentNode<UserInfo2Query> = gql`
  query userInfo2 {
    me {
      id
      email
    }
  }
`;

const Content = () => {
  const { data } = useSuspenseQuery(QUERY);

  const { email } = data.me;

  return <div>{email}</div>;
};

export const UserInfo2 = () => {
  return (
    <ErrorBoundary fallback={<div>Error</div>}>
      <Suspense fallback={<div>Loading...</div>}>
        <Content />
      </Suspense>
    </ErrorBoundary>
  );
};
