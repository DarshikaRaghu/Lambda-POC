import { route } from "./router.mjs";
import * as controllers from "./controllers/index.mjs";

export async function handler(event) {
  const controllerName = route(event);

  if (!controllerName) {
    return {
      statusCode: 404,
      body: JSON.stringify({ error: "Route not found" }),
    };
  }

  const controllerFn = controllers[controllerName];

  try {
    return await controllerFn(event);
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Internal Server Error",
        details: err.message,
      }),
    };
  }
}

