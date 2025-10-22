import { Header } from '../components/Header';
import './NotFoundPage.css';

export function NotFoundPage({ cart }){
  return (
    <>
      <Header cart={cart}/>

      <div className="not-found-container">
        <div className="not-found-message">
          404 | PAGE NOT FOUND
        </div>
      </div>
    </>
  );
}