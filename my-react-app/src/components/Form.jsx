import { Form, Input, Button, message } from 'antd';

export default function FormComponent() {

  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = (values) => {
    messageApi.success('Form submitted successfully');
    console.log('Form data:', values);
  };

  return (
    <div style={{
      maxWidth: 420,
      margin: '20px auto',
      padding: '0 10px'
    }}>

      {contextHolder}

      <Form layout="vertical" onFinish={onFinish}>

        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: 'Please enter your name' }]}
        >
          <Input placeholder="Your name" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Please enter email' },
            { type: 'email', message: 'Incorrect email format' }
          ]}
        >
          <Input placeholder="Your email" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Submit
        </Button>

      </Form>
    </div>
  );
}