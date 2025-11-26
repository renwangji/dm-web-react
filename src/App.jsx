import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout, ConfigProvider } from 'antd'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import Detail from './pages/Detail/Detail'

const { Content } = Layout

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          colorBgBase: '#ffffff',
          colorTextBase: '#000000',
          borderRadius: 6,
          wireframe: false,
        },
      }}
    >
      <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
        <Header />
        <Content style={{ padding: '24px', background: '#ffffff' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detail/:id" element={<Detail />} />
          </Routes>
        </Content>
      </Layout>
    </ConfigProvider>
  )
}

export default App