export const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "It's not about having time, it's about making time.", author: "Unknown" },
  { text: "One task at a time. Done well.", author: "Unknown" },
  { text: "Deep work is the ability to focus without distraction.", author: "Cal Newport" },
  { text: "Small steps every day lead to big results.", author: "Unknown" },
  { text: "Your focus determines your reality.", author: "Qui-Gon Jinn" },
  { text: "The key is not to prioritize your schedule but to schedule your priorities.", author: "Stephen Covey" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Concentrate all your thoughts upon the work at hand.", author: "Alexander Graham Bell" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "Either you run the day or the day runs you.", author: "Jim Rohn" },
  { text: "Do the hard jobs first. The easy jobs will take care of themselves.", author: "Dale Carnegie" },
  { text: "Productivity is never an accident. It is always the result of a commitment.", author: "Paul Meyer" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "If you spend too much time thinking about a thing, you'll never get it done.", author: "Bruce Lee" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Excellence is not a destination but a continuous journey.", author: "Brian Tracy" },
  { text: "Work hard in silence. Let success make the noise.", author: "Frank Ocean" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "Don't count the days. Make the days count.", author: "Muhammad Ali" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Stay focused, go after your dreams and keep moving toward your goals.", author: "LL Cool J" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "You are what you do, not what you say you'll do.", author: "Carl Jung" },
  { text: "An hour of planning can save ten hours of doing.", author: "Dale Carnegie" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Take care of the minutes and the hours will take care of themselves.", author: "Lord Chesterfield" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
  { text: "You don't need more time. You need more focus.", author: "Unknown" },
  { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
  { text: "Every moment wasted is a moment that could have changed your life.", author: "Unknown" },
  { text: "The difference between successful people is how they use their time.", author: "Unknown" },
  { text: "The biggest risk is not taking any risk.", author: "Mark Zuckerberg" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown" },
  { text: "Stay humble. Be a student. Work hard.", author: "Unknown" },
  { text: "One focused hour beats three distracted ones.", author: "Unknown" },
  { text: "The best time to start was yesterday. The next best time is now.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  { text: "Your mind is a tool. Keep it sharp and focused.", author: "Unknown" },
  { text: "Little by little, a little becomes a lot.", author: "Tanzanian Proverb" },
  { text: "Clarity of mind means clarity of passion.", author: "Blaise Pascal" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Time is the scarcest resource. Guard it well.", author: "Peter Drucker" },
  { text: "Think big, start small, act now.", author: "Unknown" },
  { text: "A year from now you may wish you had started today.", author: "Karen Lamb" },
];

export const getRandomQuote = () => {
  const index = Math.floor(Math.random() * QUOTES.length);
  return QUOTES[index];
};

export const getDailyQuote = () => {
  const today = new Date().toDateString();
  // Same quote for the whole day, changes daily
  const dayIndex = new Date().getDate() + new Date().getMonth() * 31;
  return QUOTES[dayIndex % QUOTES.length];
};
