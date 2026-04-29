// Test script for natural language parsing
const testParse = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/v1/parse-expense', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: 'Spent 500 on groceries today'
      })
    });

    const result = await response.json();
    console.log('Test result:', result);
    console.log('Response status:', response.status);
  } catch (error) {
    console.error('Test failed:', error);
  }
};

testParse();