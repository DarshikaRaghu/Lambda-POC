export async function getUser(event) {
  return {
    statusCode: 200,
    body: JSON.stringify({ user: "John Doe", message: "User fetched" }),
  };
}

