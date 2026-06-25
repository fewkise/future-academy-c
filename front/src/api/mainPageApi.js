const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const getMainPage = async () => {
  const response = await fetch(`${API_URL}/api/main-page`);
  if (!response.ok) throw new Error('Failed to load main page');
  return response.json();
};

export const sendRequest = async (data) => {
  const response = await fetch(`${API_URL}/api/requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error('Failed to send request');
  return response.json();
};