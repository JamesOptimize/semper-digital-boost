import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  // The generated sign-in attacher (attachSupabaseAuth) is intentionally left out: this site has
  // no sign-in, and registering it ships the whole backend client to every visitor's browser.
  // Add it back here before building any sign-in or account feature.
  functionMiddleware: [],
  requestMiddleware: [errorMiddleware],
}));
