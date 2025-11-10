import { UserInfo1Query } from "@/components/UserInfo1";
import { UserInfo2Query } from "@/components/UserInfo2";
import { graphql, HttpResponse } from "msw";
import { setupWorker } from "msw/browser";

export const worker = setupWorker(
  graphql.query<UserInfo1Query>("userInfo1", () => {
    return HttpResponse.json({
      data: {
        me: {
          id: "usr_123",
          firstName: "John",
          lastName: "Doe",
        },
      },
    });
  }),
  graphql.query<UserInfo2Query>("userInfo2", () => {
    return HttpResponse.json({
      data: {
        me: {
          id: "usr_123",
          email: "example@example.example",
        },
      },
    });
  }),
);
