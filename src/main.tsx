import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MyShopApp from './MyShopApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MyShopApp />
  </StrictMode>,
)
