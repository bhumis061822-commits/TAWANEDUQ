export interface Question {
  id: number;
  text: string;
  options: string[];
  professionWeights: Record<string, number>;
}

const questionPool: Record<number, Question[]> = {};

function makeQuestions(grade: number): Question[] {
  const isJunior = grade <= 5;
  const isMid = grade >= 6 && grade <= 8;

  if (isJunior) {
    return [
      { id: 1, text: "What do you enjoy doing the most?", options: ["Helping sick people", "Building and fixing things", "Reading and arguing", "Drawing and creating"], professionWeights: { Doctor: 3, Engineer: 2, Lawyer: 1, Artist: 3 } },
      { id: 2, text: "If you could have a superpower, which would you choose?", options: ["Healing others", "Inventing anything", "Knowing all laws", "Creating beautiful things"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 2, Artist: 2 } },
      { id: 3, text: "What is your favourite subject?", options: ["Biology / Science", "Maths / Computers", "Social Studies / History", "Art / Music"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 2, Artist: 3 } },
      { id: 4, text: "When a friend is hurt, what do you do?", options: ["Try to help and care for them", "Think about how to prevent it next time", "Make sure someone is responsible", "Draw how it happened"], professionWeights: { Doctor: 3, Engineer: 2, Lawyer: 3, Artist: 1 } },
      { id: 5, text: "What kind of books do you love?", options: ["Stories about doctors and hospitals", "Science and technology books", "Mystery and detective stories", "Stories with imagination and magic"], professionWeights: { Doctor: 3, Engineer: 2, Lawyer: 2, Artist: 3 } },
    ];
  } else if (isMid) {
    return [
      { id: 1, text: "What type of project excites you most?", options: ["A health awareness campaign", "A coding or robotics project", "Debating a social issue", "Designing a school magazine"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 2, Artist: 2 } },
      { id: 2, text: "How do you solve a difficult problem?", options: ["Research every angle carefully", "Break it into logical steps", "Argue both sides till I find the truth", "Think creatively and outside the box"], professionWeights: { Doctor: 2, Engineer: 3, Lawyer: 3, Artist: 2 } },
      { id: 3, text: "Which activity sounds most rewarding?", options: ["Volunteering at a hospital", "Building a mobile app", "Winning a debate competition", "Exhibiting my artwork"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 3, Artist: 3 } },
      { id: 4, text: "What motivates you most?", options: ["Saving lives and helping people", "Creating something no one has made", "Ensuring justice for everyone", "Expressing myself through art"], professionWeights: { Doctor: 3, Engineer: 2, Lawyer: 3, Artist: 3 } },
      { id: 5, text: "Which career path interests you?", options: ["Medicine or surgery", "Software or mechanical engineering", "Law or public policy", "Design or media"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 3, Artist: 3 } },
    ];
  } else {
    return [
      { id: 1, text: "Which subject do you spend the most time studying?", options: ["Biology, Chemistry, Physics", "Mathematics and Computer Science", "History, Political Science, Economics", "Fine Arts, Mass Communication"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 2, Artist: 2 } },
      { id: 2, text: "How would you describe your decision-making style?", options: ["Evidence-based and empathetic", "Systematic and data-driven", "Principled and argumentative", "Intuitive and experimental"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 3, Artist: 2 } },
      { id: 3, text: "What long-term impact do you want to create?", options: ["Improve healthcare for millions", "Build technology that changes the world", "Reform laws and deliver justice", "Inspire through art and culture"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 3, Artist: 3 } },
      { id: 4, text: "Which entrance exam are you preparing for or considering?", options: ["NEET (Medical)", "JEE / GATE (Engineering)", "CLAT / UPSC (Law / Civil Services)", "NID / NIFT (Design)"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 3, Artist: 3 } },
      { id: 5, text: "What best describes your ideal work environment?", options: ["Hospital or clinic — helping patients", "Tech lab or company — building solutions", "Courtroom or firm — arguing cases", "Studio or agency — creating campaigns"], professionWeights: { Doctor: 3, Engineer: 3, Lawyer: 3, Artist: 3 } },
    ];
  }
}

export function getQuestionsForGrade(grade: number): Question[] {
  if (!questionPool[grade]) {
    questionPool[grade] = makeQuestions(grade);
  }
  return questionPool[grade];
}

export function calculateProfessions(
  questions: Question[],
  answers: { questionId: number; selectedOption: number }[]
): { name: string; score: number; description: string }[] {
  const scores: Record<string, number> = { Doctor: 0, Engineer: 0, Lawyer: 0, Artist: 0 };

  for (const answer of answers) {
    const q = questions.find(q => q.id === answer.questionId);
    if (!q) continue;
    const weight = answer.selectedOption + 1;
    for (const [prof, w] of Object.entries(q.professionWeights)) {
      scores[prof] = (scores[prof] ?? 0) + w * weight;
    }
  }

  const maxScore = Math.max(...Object.values(scores));

  const descriptions: Record<string, string> = {
    Doctor: "Your empathy, curiosity about the human body, and desire to heal make medicine a natural calling. You could excel in surgery, pediatrics, or research.",
    Engineer: "Your analytical mind, love for systems, and drive to build make engineering your path. From software to civil to aerospace — the world needs your thinking.",
    Lawyer: "Your sharp reasoning, sense of justice, and persuasive nature point toward law. You could be a corporate lawyer, public defender, or judge.",
    Artist: "Your creativity, emotional intelligence, and unique perspective open doors in design, media, fine arts, or performing arts.",
  };

  return Object.entries(scores)
    .map(([name, score]) => ({
      name,
      score: Math.round((score / (maxScore || 1)) * 100),
      description: descriptions[name] ?? "",
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
