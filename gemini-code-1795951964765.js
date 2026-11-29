const API_CONFIG = {
  endpoint: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec',
  enabled: true
};

async function submitRegistrationToSheet(payload) {
  if (!API_CONFIG.enabled || !API_CONFIG.endpoint) return { success: false };

  await fetch(API_CONFIG.endpoint, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify(payload)
  });

  return { success: true };
}