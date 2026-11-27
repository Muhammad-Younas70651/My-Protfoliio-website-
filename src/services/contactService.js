export async function sendContactMessage(payload) {
  // Simulated async API request (swap with fetch/EmailJS later)
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (!payload?.email) {
    throw new Error('Missing recipient details');
  }

  return {
    ok: true,
    timestamp: new Date().toISOString(),
  };
}