import chalk from 'chalk';

/**
 * Display the Janus banner on startup
 * Two-faced Roman god: reads project code, writes implementation
 */
export function showBanner() {
  const cyan = chalk.bold.cyan;
  const yellow = chalk.bold.yellow;
  const dimmed = chalk.dim;

  console.log(`
${dimmed('  ╭──────────────────────────────────────────────╮')}
${cyan('        ####    ##     ###  ##  ##  ###   ## ##')}
${cyan('        ##      ##      ## ##  ##   ##  ##   ##')}
${cyan('        ##    ## ##    # ## #  ##   ##  ####')}
${cyan('        ##    ##  ##   ## ##   ##   ##   #####')}
${yellow('    ##  ##    ## ###   ##  ##  ##   ##      ###')}
${yellow('    ##  ##    ##  ##   ##  ##  ##   ##  ##   ##')}
${yellow('     ## #    ###  ##  ###  ##   ## ##    ## ##')}
${dimmed('  │')}   ${chalk.white.bold('🪞  J A N U S')}                              ${dimmed('│')}
${dimmed('  │')}   ${chalk.gray('The two-faced coding robot. Reads code. Writes code.')}  ${dimmed('│')}
${dimmed('  ╰──────────────────────────────────────────────╯')}
`);
}