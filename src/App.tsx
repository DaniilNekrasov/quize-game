import React, { useState, useEffect, useRef } from "react";
import TimerWorker from "./workers/timerWorker?worker";
import type {
  IQuestion,
  IQuizSettings,
  ITriviaQuestion,
} from "./types/question";
import { Button, Form, notification, Spin } from "antd";
import { getQuestions } from "./api/quizApi";
import { useWatch } from "antd/es/form/Form";
import he from "he";
import { SettingsForm } from "./components/SettingsForm/SettingsForm";
import { QuestionCard } from "./components/QuestionCard/QuestionCard";

const App: React.FC = () => {
  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [form] = Form.useForm();
  const workerRef = useRef<Worker | null>(null);
  const answerTime = useWatch("answerTime", { form, preserve: true });
  const [timeLeft, setTimeLeft] = useState(answerTime);

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setTimeLeft(answerTime);
      workerRef.current?.postMessage({
        action: "start",
        duration: answerTime,
      });
    } else {
      setIsFinished(true);
      workerRef.current?.postMessage({ action: "stop" });
    }
  };

  useEffect(() => {
    workerRef.current = new TimerWorker();
    workerRef.current.onmessage = (e: MessageEvent<number>) => {
      setTimeLeft(e.data);
      if (e.data === 0) {
        notification.error({
          placement: "bottomLeft",
          message: "Time is up!",
          description:
            "Correct answer is: " + questions[currentIdx].correct_answer,
        });
        handleNext();
      }
    };

    return () => workerRef.current?.terminate();
  }, [questions, currentIdx]);

  const handleStartQuize = async (values: IQuizSettings) => {
    try {
      const { amount, difficulty, category } = values;
      const query = new URLSearchParams({
        amount: amount.toString(),
        difficulty,
        category,
      });
      setLoading(true);
      const res = await getQuestions(query);
      const data = await res.json();
      const formatted = data.results.map((q: ITriviaQuestion) => ({
        ...q,
        all_answers: [...q.incorrect_answers, q.correct_answer]
          .map((ans) => he.decode(ans))
          .sort(() => Math.random() - 0.5),
      }));
      setQuestions(formatted);
      setTimeLeft(answerTime);
    } catch {
      notification.error({
        placement: "bottomLeft",
        message: "Something went wrong!",
        description: "Try to change settings and start quize again",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (questions.length > 0 && !isFinished) {
      workerRef.current?.postMessage({
        action: "start",
        duration: answerTime,
      });
    }
  }, [currentIdx, questions.length, isFinished]);

  const handleAnswer = (answer: string) => {
    if (answer === he.decode(questions[currentIdx].correct_answer)) {
      setScore((prev) => prev + 1);
      notification.success({
        message: "Correct answer!",
        description: "You got 1 point",
        placement: "bottomLeft",
      });
    } else {
      notification.error({
        placement: "bottomLeft",
        message: "Wrong answer!",
        description:
          "Correct answer is: " + questions[currentIdx].correct_answer,
      });
    }
    handleNext();
  };

  const restartGame = () => {
    setScore(0);
    setCurrentIdx(0);
    setIsFinished(false);
    setQuestions([]);
  };

  if (loading) return <Spin className="spiner" size="large" />;

  if (isFinished)
    return (
      <div className="quiz-container">
        <div className="finish">
          Game over! Score: {score}/{questions.length}
          <Button onClick={restartGame}>Try again</Button>
        </div>
      </div>
    );

  return (
    <div className="quiz-container">
      {!questions.length ? (
        <SettingsForm form={form} handleStartQuize={handleStartQuize} />
      ) : (
        <QuestionCard
          questions={questions}
          currentIdx={currentIdx}
          handleAnswer={handleAnswer}
          timeLeft={timeLeft}
        />
      )}
    </div>
  );
};

export default App;
