// weather.js

export async function weatherdata(location = 'london', units = 'metric') {
  const apiKey = '42795Q32AVAG29UDT3NERGE4A';
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?key=${apiKey}&unitGroup=${units}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 400) {
        throw new Error('Location not found. Please check the spelling.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
    throw error; // Let the caller handle the error UI
  }
}
