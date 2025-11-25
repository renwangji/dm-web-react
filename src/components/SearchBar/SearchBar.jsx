import { Input, Button } from 'antd';
import styles from './SearchBar.module.css';

const SearchBar = ({ onSearch }) => {
  const handleSearch = (values) => {
    onSearch && onSearch(values);
  };

  return (
    <div className={styles.searchBar}>
      <Input.Search
        placeholder="搜索债券..."
        onSearch={handleSearch}
        style={{ width: 300 }}
      />
    </div>
  );
};

export default SearchBar;
