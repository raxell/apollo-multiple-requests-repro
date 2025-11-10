import React, { Suspense } from "react";
import { gql, TypedDocumentNode } from "@apollo/client";
import { useSuspenseQuery } from "@apollo/client/react";
import { ErrorBoundary } from "react-error-boundary";

export type UserInfo1Query = {
  me: {
    id: string;
    firstName: string;
    lastName: string;
  };
};

const QUERY: TypedDocumentNode<UserInfo1Query> = gql`
  query userInfo1 {
    me {
      id
      firstName
      lastName
    }
  }
`;

const Content = () => {
  const { data } = useSuspenseQuery(QUERY);

  const { firstName, lastName } = data.me;

  return (
    <div>
      {firstName} {lastName}
    </div>
  );
};

export const UserInfo1 = () => {
  return (
    <ErrorBoundary fallback={<div>Error</div>}>
      <Suspense fallback={<div>Loading...</div>}>
        <Content />
      </Suspense>
    </ErrorBoundary>
  );
};
