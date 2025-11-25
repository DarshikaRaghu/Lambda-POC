export async function getBalance() {
  return {
    statusCode: 200,
    body: JSON.stringify({ balance: 100 }),
  };
}