import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '../node_modules/tailwindcss/index.css'
import './index.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
AOS.init({
  delay: 0,
  duration: 800,
  easing: 'ease-out',
  mirror: false,
  once: true,
  offset: 10,
  startEvent: 'load',
  // Disable AOS globally to prevent elements staying hidden inside inner scroll containers (mobile)
  disable: true
});

createRoot(document.getElementById('root')).render(
  <App />
)
