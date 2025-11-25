import { Layout, Typography } from 'antd';
import styles from './Header.module.css';

const { Title } = Typography;

const Header = () => {
  return (
    <Layout.Header className={styles.header}>
      <div className={styles.container}>
        <Title level={3} className={styles.title}>
          DM金融报价系统
        </Title>
        <div className={styles.userInfo}>
          欢迎使用
        </div>
      </div>
    </Layout.Header>
  );
};

export default Header;
