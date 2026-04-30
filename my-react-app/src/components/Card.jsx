import { Card } from 'antd';

export default function CardComponent({ text }) {
  return (
    <Card
      title="Project Description"
      style={{
        width: '100%',
        maxWidth: 360,
        margin: '20px auto'
      }}
    >
      <p>{text}</p>
      <p>This project demonstrates working with components and form validation.</p>
    </Card>
  );
}