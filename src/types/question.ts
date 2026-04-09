export interface ITriviaQuestion {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface IQuestion extends ITriviaQuestion {
  all_answers: string[];
}

export interface IQuizSettings {
  amount: number;
  difficulty: string;
  category: string;
  answerTime: number;
}
