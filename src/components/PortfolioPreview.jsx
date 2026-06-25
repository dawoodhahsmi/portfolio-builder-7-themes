import { usePortfolio } from '../context/PortfolioContext';
import PortfolioLayout from './portfolio/PortfolioLayout';

export default function PortfolioPreview() {
  const { data } = usePortfolio();
  return <div className="w-full h-full overflow-y-auto no-scrollbar"><PortfolioLayout data={data} compact interactive={false} /></div>;
}
