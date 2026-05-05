"use client";

import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { ApolloProvider } from "@apollo/client/react";
import { useAtom } from "jotai";
import { useMemo } from "react";
import { tokenAtom } from "@/states/token";

export function ApolloWrapper({ children }: { children: React.ReactNode }) {
  const [token] = useAtom(tokenAtom);

  const client = useMemo(() => {
    const authLink = setContext((_, { headers }) => {
      return {
        headers: {
          ...headers,
          authorization: token ? `Bearer ${token}` : "",
        },
      };
    });

    return new ApolloClient({
      link: authLink.concat(
        new HttpLink({
          uri: "/api/graphql",
        }),
      ),
      cache: new InMemoryCache(),
    });
  }, [token]);

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
