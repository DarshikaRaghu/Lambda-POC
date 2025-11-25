const routes = {
  GET: {
    "/ccip/user": "getUser",
    "/ccip/balance": "getBalance",
  },
  POST: {
    "/ccip/send": "postSend",
    "/ccip/verify": "postVerify",
  },
  PUT: {
  "/ccip/update": "putUpdate",
  },
  PATCH: {},
  DELETE: {},
};

export function route(event) {
  const method = event.httpMethod;
  const path = event.path;

  return routes?.[method]?.[path] || null;
}

