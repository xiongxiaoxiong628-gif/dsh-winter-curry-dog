/**
 * Host half of the Winter curry dog skin.
 *
 * Everything the skin draws lives in the Client module, including the art,
 * which is embedded there as data URLs: the desktop window renders the page
 * from `dsh-app://app`, where the Host's HTTP routes are not reachable, so
 * serving PNGs from the Host only worked in an external browser.
 *
 * This half stays as an ordinary plugin so the bundle resolves and the row
 * appears in Plugins.
 */
export function apply() {}
