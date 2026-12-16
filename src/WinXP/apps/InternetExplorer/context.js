import React from 'react';

// Downstream products configure the browser through <WinXP browser={...} />:
// { favorites: [{ title, url }], openExternal: url => void }
// openExternal replaces window.open for View > Open in New Tab.
export default React.createContext({ favorites: [] });
