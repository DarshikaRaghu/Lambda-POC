export async function putUpdate(event) {
  const data = JSON.parse(event.body || "{}");

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Update processed",
      payload: data
    }),
  };
}
