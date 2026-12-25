'use strict';
(function(){
  const counts=window.HALO_UNIVERSE_V13?.counts;
  if(!counts)return;
  const fields={entries:'entries',images:'unique_png_assets',added:'new_png_assets',missing:'missing_images'};
  for(const [id,key] of Object.entries(fields))document.getElementById(id).textContent=Number(counts[key]).toLocaleString('fr');
})();
