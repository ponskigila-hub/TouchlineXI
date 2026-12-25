// What the visitor chose in Help & settings. Kept in this browser only.
const DEFAULTS = { controls: "easy", cam: "tv", quality: "auto", sound: true, hints: true, names: true, map: true, feed: true, replay: true, tour: true, fx: true };
export const settings = () => { try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem("txi-settings") || "{}") }; } catch { return { ...DEFAULTS }; } };
export const saveSetting = (k, v) => { try { localStorage.setItem("txi-settings", JSON.stringify({ ...settings(), [k]: v })); } catch { /* private window: it lasts until the page is closed */ } };
export const seen = (name) => { try { return !!localStorage.getItem("txi-seen-" + name); } catch { return true; } };
/** true once per browser and per name: used to greet a first visitor */
export const firstTime = (name) => { if (seen(name)) return false; try { localStorage.setItem("txi-seen-" + name, "1"); return true; } catch { return false; } };
