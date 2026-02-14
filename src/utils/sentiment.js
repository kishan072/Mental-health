// Basic local sentiment analysis (keyword-based)

const keywords = {
  stress: ['anxious', 'stress', 'worried', 'overwhelmed', 'panic', 'deadline', 'exam', 'fail', 'pressure', 'burnout'],
  calm: ['relax', 'peace', 'calm', 'breathe', 'meditate', 'quiet', 'sleep', 'rest'],
  sad: ['sad', 'depressed', 'lonely', 'cry', 'hopeless', 'tired', 'exhausted'],
  happy: ['happy', 'joy', 'excited', 'good', 'great', 'love', 'proud', 'accomplished']
};

export const analyzeSentiment = (text) => {
  const lowerText = text.toLowerCase();
  const scores = {
    stress: 0,
    calm: 0,
    sad: 0,
    happy: 0
  };

  Object.keys(keywords).forEach(category => {
    keywords[category].forEach(word => {
      if (lowerText.includes(word)) {
        scores[category]++;
      }
    });
  });

  // Calculate dominant emotion
  let dominant = 'neutral';
  let maxScore = 0;

  Object.entries(scores).forEach(([emotion, score]) => {
    if (score > maxScore) {
      maxScore = score;
      dominant = emotion;
    }
  });

  // Simple logic to determine if intervention is needed
  // If stress or sad score is high, recommend intervention
  const needsIntervention = (scores.stress > 0 || scores.sad > 0) && (scores.stress + scores.sad >= scores.happy + scores.calm);

  return {
    scores,
    dominant,
    needsIntervention
  };
};
