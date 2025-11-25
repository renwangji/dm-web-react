import { Card, Descriptions } from 'antd';
import styles from './Detail.module.css';

const Detail = () => {
  return (
    <Card title="债券详情">
      <Descriptions column={2}>
        <Descriptions.Item label="债券代码">000001</Descriptions.Item>
        <Descriptions.Item label="债券名称">测试债券</Descriptions.Item>
        <Descriptions.Item label="最新价格">¥100.00</Descriptions.Item>
        <Descriptions.Item label="涨跌幅">+0.5%</Descriptions.Item>
      </Descriptions>
    </Card>
  );
};

export default Detail;
