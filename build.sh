#!/bin/sh
cat src/a.html src/1core.js src/0text.js src/0story.js src/0missions.js src/0histoire.js src/0saison2.js src/0campagne.js src/0saga.js src/2town.js src/3zones.js src/3chars.js src/4poses.js src/4ik.js src/5render.js src/6course.js src/6facade.js src/6monuments.js src/7city.js src/8game.js src/9motiv.js src/9houma.js src/9fantome.js src/9dossier.js src/9combat.js src/9cite.js src/9commandes.js src/9campagne.js src/9saga.js src/9natif.js src/9ui.js > index.html
echo '</script></body></html>' >> index.html
sed 's#https://cdn.jsdelivr.net/npm/three@0.170.0/build/#./lib/#;s#https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/#./lib/jsm/#' index.html > dev.html
