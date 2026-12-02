// Shared by the desktop menu (Header.jsx) and the mobile one (MenuItems.jsx).
// Kept out of the component files so React's fast refresh still works there.

// The studio's public schedule, on the Dome app -- the Schedule menu's
// "Studio" link, next to the class schedule.
export const STUDIO_SCHEDULE_URL = "https://dome.swingconnexion.com/schedule-public";

// Link props for an item marked `newTab` (the studio schedule): it opens in a
// new tab, so the site stays open behind it.
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };
