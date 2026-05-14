import chalk from 'chalk';
import { getMemoryStats } from './memory.js';

const PANEL_WIDTH = 58;
const ANSI_PATTERN = /\x1B\[[0-9;]*m/g;

function visibleLength(value) {
  return value.replace(ANSI_PATTERN, '').length;
}

function padLine(value, width = PANEL_WIDTH) {
  return `${value}${' '.repeat(Math.max(0, width - visibleLength(value)))}`;
}

function panelLine(value = '') {
  const frame = chalk.hex('#4b4b4b');
  const panel = chalk.bgHex('#171717');
  return `${frame('  │')}${panel(` ${padLine(value)} `)}${frame('│')}`;
}

/**
 * Display the Janus banner on startup.
 * Uses a bold block logo inspired by the reference image.
 */
export function showBanner() {
  const frame = chalk.hex('#4b4b4b');
  const accent = chalk.bold.hex('#e58a69');
  const info = chalk.hex('#c7ddf7');
  const label = chalk.hex('#f0b49b');
  const subtle = chalk.hex('#a3a3a3');
  const { count } = getMemoryStats();
  const memoryLabel = count === 0
    ? 'Memory ready: no saved messages yet'
    : `Memory ready: ${count} saved message${count > 1 ? 's' : ''}`;
  const logoLines = [
    '   ██╗ █████╗ ███╗   ██╗██╗   ██╗███████╗',
    '   ██║██╔══██╗████╗  ██║██║   ██║██╔════╝',
    '   ██║███████║██╔██╗ ██║██║   ██║███████╗',
    '██╗██║██╔══██║██║╚██╗██║██║   ██║╚════██║',
    '╚█║██║██║  ██║██║ ╚████║╚██████╔╝███████║',
    ' ╚╝╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚══════╝',
  ];

  console.log();
  console.log(frame(`  ╭${'─'.repeat(PANEL_WIDTH + 2)}╮`));
  console.log(panelLine(`${label('*')} Welcome to ${chalk.white.bold('Janus')}`));
  console.log(panelLine());
  logoLines.forEach((line) => console.log(panelLine(accent(line))));
  console.log(panelLine());
  console.log(panelLine(info(memoryLabel)));
  console.log(panelLine(subtle('Reads code. Writes code. Type "memory" to inspect.')));
  console.log(frame(`  ╰${'─'.repeat(PANEL_WIDTH + 2)}╯`));
  console.log();
}
