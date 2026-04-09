import { Select, Button, Form, type FormInstance } from "antd";
import {
  answerTimeOptions,
  categoriesOptions,
  difficultyOptions,
  questionsNumberOptions,
} from "../../constants/options";
import cls from "./SettingsForm.module.css";
import type { IQuizSettings } from "../../types/question";

interface Props {
  form: FormInstance;
  handleStartQuize: (values: IQuizSettings) => Promise<void>;
}

export const SettingsForm = ({ form, handleStartQuize }: Props) => {
  return (
    <Form
      form={form}
      onFinish={handleStartQuize}
      initialValues={{
        amount: questionsNumberOptions[0].value,
        difficulty: difficultyOptions[0].value,
        category: categoriesOptions[0].value,
        answerTime: answerTimeOptions[0].value,
      }}
    >
      <h1 className={cls.title}>Quize game</h1>
      <Form.Item name={"amount"} label="Questions amount">
        <Select options={questionsNumberOptions} />
      </Form.Item>
      <Form.Item name={"difficulty"} label="Difficulty">
        <Select options={difficultyOptions} />
      </Form.Item>
      <Form.Item name={"category"} label="Category">
        <Select options={categoriesOptions} />
      </Form.Item>
      <Form.Item label="Answer time" name={"answerTime"}>
        <Select options={answerTimeOptions} />
      </Form.Item>
      <Button type="primary" htmlType="submit">
        Start quize
      </Button>
    </Form>
  );
};
