import { ApolloServer, HeaderMap } from "@apollo/server";
import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { verifyToken } from "@/lib/jwt";
import { typeDefs } from "@/graphql/typeDefs";
import { resolvers } from "@/graphql/resolvers";

export interface GraphQLContext {
  token: string | null;
  user: Record<string, unknown> | null;
}

// Singleton server — created once per process lifetime
const server = new ApolloServer<GraphQLContext>({ typeDefs, resolvers });

// Ensure server is started before handling any request
let startPromise: Promise<void> | null = null;
function ensureStarted() {
  if (!startPromise) startPromise = server.start();
  return startPromise;
}

async function handler(req: NextRequest): Promise<NextResponse> {
  await ensureStarted();
  await dbConnect();

  // Extract Bearer token from Authorization header
  const auth = req.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  const user = token ? await verifyToken(token) : null;

  // Build Apollo HeaderMap from Next.js request headers
  const headers = new HeaderMap();
  req.headers.forEach((value, key) => headers.set(key, value));

  // Parse body for non-GET requests
  let body: unknown;
  if (req.method !== "GET") {
    const text = await req.text();
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
      }
    }
  }

  const result = await server.executeHTTPGraphQLRequest({
    httpGraphQLRequest: {
      method: req.method!,
      headers,
      body,
      search: new URL(req.url).search,
    },
    context: async () => ({ token, user }),
  });

  // Build response headers
  const responseHeaders = new Headers();
  for (const [key, value] of result.headers) {
    responseHeaders.set(key, value);
  }

  if (result.body.kind === "complete") {
    return new NextResponse(result.body.string, {
      status: result.status ?? 200,
      headers: responseHeaders,
    });
  }

  // Incremental / streaming delivery (subscriptions, defer, stream)
  if (result.body.kind !== "chunked") {
    return new NextResponse(null, { status: 500 });
  }

  const encoder = new TextEncoder();
  const asyncIterator = result.body.asyncIterator;
  const stream = new ReadableStream({
    async start(controller) {
      for await (const chunk of asyncIterator) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });

  return new NextResponse(stream, {
    status: result.status ?? 200,
    headers: responseHeaders,
  });
}

export const GET = handler;
export const POST = handler;
