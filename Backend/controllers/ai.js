const allowedCategories = [
  'Food & Drink',
  'Coffee',
  'Dining',
  'Groceries',
  'Health',
  'Subscriptions',
  'Clothing',
  'Travelling',
  'Education',
  'Other'
];

const normalizeCategory = (category) => {
  if (!category || typeof category !== 'string') return 'Other';

  const cleaned = category.trim().replace(/[.]+$/, '');
  const exactMatch = allowedCategories.find((item) => item.toLowerCase() === cleaned.toLowerCase());
  if (exactMatch) return exactMatch;

  const lower = cleaned.toLowerCase();
  if (lower.includes('coffee')) return 'Coffee';
  if (lower.includes('food') || lower.includes('drink') || lower.includes('meal') || lower.includes('restaurant')) return 'Food & Drink';
  if (lower.includes('dining') || lower.includes('lunch') || lower.includes('dinner') || lower.includes('breakfast')) return 'Dining';
  if (lower.includes('grocery') || lower.includes('supermarket')) return 'Groceries';
  if (lower.includes('health') || lower.includes('pharmacy') || lower.includes('doctor')) return 'Health';
  if (lower.includes('subscription') || lower.includes('netflix') || lower.includes('spotify')) return 'Subscriptions';
  if (lower.includes('clothing') || lower.includes('apparel') || lower.includes('shoes')) return 'Clothing';
  if (lower.includes('travel') || lower.includes('flight') || lower.includes('taxi') || lower.includes('uber') || lower.includes('bus') || lower.includes('train')) return 'Travelling';
  if (lower.includes('education') || lower.includes('course') || lower.includes('school') || lower.includes('book')) return 'Education';

  return 'Other';
};

const extractResult = (output) => {
  const text = (output || '').trim();
  const jsonMatch = text.match(/\{[\s\S]*\}/);

  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        category: normalizeCategory(parsed.category || parsed.Category || parsed.category_name || ''),
        reason: (parsed.reason || parsed.explanation || parsed.note || '').trim()
      };
    } catch (err) {
      // continue to fallback parsing
    }
  }

  const firstLine = text.split('\n')[0].trim();
  const matchedCategory = allowedCategories.find((item) => item.toLowerCase() === firstLine.toLowerCase());
  if (matchedCategory) {
    return { category: matchedCategory, reason: text.split('\n').slice(1).join(' ').trim() };
  }

  return {
    category: normalizeCategory(text),
    reason: text.split('\n').slice(1).join(' ').trim()
  };
};

exports.categorizeExpense = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required for categorization.' });
    }

    const prompt = `You are an expense categorization assistant. Choose exactly one category from this list: ${allowedCategories.join(', ')}. ` +
      `Respond in valid JSON only, with keys \"category\" and \"reason\". Example:\n` +
      `{"category":"Groceries", "reason":"It is a purchase of food items"}.\n\n` +
      `Transaction title: "${title}"\nTransaction description: "${description || 'N/A'}"\n` +
      `If you cannot decide, return {"category":"Other", "reason":"No clear category found."}.`;

    const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3.2:3b',
        prompt,
        temperature: 0,
        stream: false
      })
    });

    if (!ollamaResponse.ok) {
      throw new Error(`Ollama API error: ${ollamaResponse.status}`);
    }

    const data = await ollamaResponse.json();
    const output = data.response || '';
    const result = extractResult(output);
    const reason = result.reason || 'AI chose the best match from the allowed categories.';

    return res.status(200).json({ category: result.category, reason });
  } catch (error) {
    console.error('AI categorize error:', error);
    return res.status(500).json({ message: 'Unable to categorize expense. Please try again later.' });
  }
};

exports.parseNaturalLanguage = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ message: 'Text input is required for parsing.' });
    }

    const prompt = `You are an expense parsing assistant. Parse the following natural language expense description and extract structured information.

Input text: "${text.trim()}"

Respond in valid JSON format with these keys:
- amount: Extract the monetary amount as a number (e.g., 500, 25.99). If no amount found, use null.
- category: Choose one category from this list: ${allowedCategories.join(', ')}. If no clear category, use "Other".
- date: Extract or infer the date. If today/now, use today's date in YYYY-MM-DD format. If yesterday, use yesterday's date. If a specific date mentioned, parse it to YYYY-MM-DD. If no date mentioned, use today's date.
- description: A clean description of the expense (remove amount/date/category info, keep the essence).

Example responses:
{"amount": 500, "category": "Groceries", "date": "2024-01-15", "description": "Weekly grocery shopping"}
{"amount": null, "category": "Other", "date": "2024-01-15", "description": "Coffee with friends"}

Current date: ${new Date().toISOString().split('T')[0]}

Respond with valid JSON only:`;

    const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3.2:3b',
        prompt,
        temperature: 0,
        stream: false
      })
    });

    if (!ollamaResponse.ok) {
      throw new Error(`Ollama API error: ${ollamaResponse.status}`);
    }

    const data = await ollamaResponse.json();
    const output = data.response || '';

    // Extract JSON from response
    const jsonMatch = output.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ message: 'AI returned invalid response format.' });
    }

    let parsed;
    try {
      parsed = JSON.parse(jsonMatch[0]);
    } catch (err) {
      return res.status(500).json({ message: 'AI returned invalid JSON.' });
    }

    // Validate and normalize the response
    const result = {
      amount: typeof parsed.amount === 'number' && parsed.amount > 0 ? parsed.amount : null,
      category: normalizeCategory(parsed.category || 'Other'),
      date: parsed.date || new Date().toISOString().split('T')[0],
      description: (parsed.description || text.trim()).substring(0, 200) // Limit description length
    };

    return res.status(200).json(result);
  } catch (error) {
    console.error('AI parse error:', error);
    return res.status(500).json({ message: 'Unable to parse expense. Please try again later.' });
  }
};
