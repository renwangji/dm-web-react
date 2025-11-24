import { useState, useEffect } from 'react'
import { Card, Table, Tag, message } from 'antd'
import { getQuoteList } from '../../services/api'
import SearchBar from '../../components/SearchBar/SearchBar'

const Home = () => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  const columns = [
    {
      title: '债券代码',
      dataIndex: 'bondCode',
      key: 'bondCode',
    },
    {
      title: '债券名称',
      dataIndex: 'bondName',
      key: 'bondName',
    },
    {
      title: '最新价格',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `¥${price}`
    },
    {
      title: '涨跌幅',
      dataIndex: 'changePercent',
      key: 'changePercent',
      render: (percent) => (
        <Tag color={percent >= 0 ? 'red' : 'green'}>
          {percent >= 0 ? '+' : ''}{percent}%
        </Tag>
      )
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
    }
  ]

  const loadData = async (params = {}) => {
    setLoading(true)
    try {
      const result = await getQuoteList(params)
      setData(result.data)
    } catch (error) {
      message.error('获取数据失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleSearch = (values) => {
    loadData(values)
  }

  return (
    <div>
      <Card>
        <SearchBar onSearch={handleSearch} />
        <Table
          columns={columns}
          dataSource={data}
          loading={loading}
          rowKey="bondCode"
          pagination={{
            total: data.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true
          }}
        />
      </Card>
    </div>
  )
}

export default Home
