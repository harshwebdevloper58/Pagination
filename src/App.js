import './App.css';
import Card from './Pages/Card';
import { useEffect, useState } from 'react';
import Pagination from './Pages/Pagination';

function App() {
  const [Coin, setCoin] = useState([]);
  const [currentdata, setcurrentdata] = useState([]);
  const [page, setpage] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const perpage = 10;

  useEffect(() => {
    fetch("http://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false")
      .then((res) => res.json())
      .then((data) => {
        setCoin(data);
      });
  }, []);

  useEffect(() => {
    setpage(Math.ceil(Coin.length / perpage));
  }, [Coin]);

  useEffect(() => {
    const startIndex = (currentPage - 1) * perpage;
    const endIndex = startIndex + perpage;
    setcurrentdata(Coin.slice(startIndex, endIndex));
  }, [Coin, currentPage]);

  return (
    <div className="App">
      <Card currentdata={currentdata} />
      <Pagination page={page} onPageChange={setCurrentPage} />
    </div>
  );
}

export default App;