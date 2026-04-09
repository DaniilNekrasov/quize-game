import { Button } from "antd";
import he from "he";
import type { IQuestion } from "../../types/question";
import cls from "./QuestionCard.module.css";

interface Props {
  questions: IQuestion[];
  currentIdx: number;
  handleAnswer: (answer: string) => void;
  timeLeft: number;
}

export const QuestionCard = ({
  questions,
  currentIdx,
  handleAnswer,
  timeLeft,
}: Props) => {
  const currentQuestion = questions[currentIdx];

  return (
    <>
      <header>
        <progress value={currentIdx + 1} max={questions.length} />
        <time
          role="timer"
          className={timeLeft > 3 ? cls.greenTimer : cls.redTimer}
        >
          Time left: {timeLeft}s.
        </time>
      </header>

      <section className={cls.quiz_content}>
        <div className={cls.questions_info}>
          <p>Difficulty: {currentQuestion?.difficulty}</p>
          <p>Category: {he.decode(currentQuestion?.category)}</p>
        </div>
        <h2>{he.decode(currentQuestion?.question)}</h2>
        <div className={cls.options}>
          {currentQuestion.all_answers.map((ans) => (
            <Button
              className={cls.answer_btn}
              key={ans}
              onClick={() => handleAnswer(ans)}
            >
              {ans}
            </Button>
          ))}
        </div>
      </section>
    </>
  );
};
