import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
} from "react-router-dom";
import App from './App.jsx'
import RectangleProvider from './RectangleProvider.jsx'
import Rules from './Rules.jsx';
import TikTakToe from './TikTakToe.jsx';
import TicTacToeProviver from './TicTacToeProvider.jsx';
import BoggleGame from './BoggleGame.jsx';
import BoggleProvider from './BoggleProvider.jsx';

const router = createBrowserRouter([
  {
    path: '/rules',
    element: <Rules />
  },
  {
    path: '/',
    element: <BoggleProvider>
      <BoggleGame />
    </BoggleProvider>
  },
  {
    path: '/credits',
    element: <div>To do, as well</div>
  },
  {
    path: '/tik',
    element: <TicTacToeProviver>
      <TikTakToe />
      </TicTacToeProviver>
  }


])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <RouterProvider router={router} />
  </StrictMode>,
)


// <App /> => App()