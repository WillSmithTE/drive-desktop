import { ipcMain } from 'electron';

import { isAutoLaunchEnabled, toggleAutoLaunch } from './service';
import electronStore from '../config';

export function setupAutoLaunchHandlers() {
  ipcMain.handle('is-auto-launch-enabled', isAutoLaunchEnabled);
  ipcMain.handle('toggle-auto-launch', toggleAutoLaunch);
  ipcMain.handle('get-start-minimized', () => electronStore.get('startMinimized'));
  ipcMain.handle('toggle-start-minimized', () => {
    const current = electronStore.get('startMinimized');
    electronStore.set('startMinimized', !current);
  });
}
