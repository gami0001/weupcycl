const url = import.meta.env.SUPABASE_URL;
const key = import.meta.env.SUPABASE_KEY;

export async function fetchData(endpoint) {
  const response = await fetch(`${url}/rest/v1/${endpoint}`, {
    headers: {
      apikey: key,
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return await response.json();
}

export async function postData(endpoint, data) {
  const response = await fetch(`${url}/rest/v1/${endpoint}`, {
    method: "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
}
