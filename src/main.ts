import './styles/main.css';
import { pwaManager } from './services/pwa';
import { MahjongApp } from './ui/app';

function bootstrap(): void {
  pwaManager.registerServiceWorker();
  const root = document.getElementById('app');
  if (!root) return;
  new MahjongApp(root);
}

bootstrap();
