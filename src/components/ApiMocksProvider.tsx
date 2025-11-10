"use client";

import { type ReactNode, useEffect, useState } from "react";

const API_MOCKS_ENABLED = true;

type Props = {
  children: ReactNode;
};

export const ApiMocksProvider = ({ children }: Props) => {
  const [initializationCompleted, setInitializationCompleted] =
    useState(!API_MOCKS_ENABLED);

  useEffect(() => {
    (async () => {
      if (API_MOCKS_ENABLED && typeof window !== "undefined") {
        try {
          const { worker } = await import("@/mocks/browser");
          await worker.start();
        } catch (error) {
          console.error("Failed to start API mocks:", error);
        }

        setInitializationCompleted(true);
      }
    })();
  }, []);

  if (!initializationCompleted) {
    return null;
  }

  return children;
};
