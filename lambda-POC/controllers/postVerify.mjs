export async function postVerify(event) {
  const data = JSON.parse(event.body || "{}");

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Post Verify processed",
      payload: data
    }),
  };
}