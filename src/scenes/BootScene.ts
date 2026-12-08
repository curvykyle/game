import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '@/config';

// First scene: load assets here, then hand off to the menu/game scene.
export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload(): void {
    // this.load.setPath('assets');
  }

  create(): void {
    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'boot ok', {
        fontFamily: 'monospace',
        fontSize: '8px',
        color: '#f4f4f4',
      })
      .setOrigin(0.5);
  }
}
