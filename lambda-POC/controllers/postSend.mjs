export async function postSend(event) {
  const data = JSON.parse(event.body || "{}");

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Send processed",
      payload: data
    }),
  };
}