// Backgrounds: web/bg_<name>.jpg, 1080x1920. A missing file is replaced by a plain stand-in, so you can draft first.
const PLATES=['court','roof'];
// lamps that flicker: name:[[x,y,radius],...]     sun or moon rays: name:[[x,y,angle,width,length,'r,g,b'],...]
const LAMPS={court:[],roof:[]};
const RAYS={court:[[560,-60,.1,120,1500,'255,214,130']]};
// blurred things in front of the lens: 'throne' curtains, 'camp' dark grass, 'hill' poppies, 'obs' lantern, 'dig' earth
const FRONT={court:'throne'};
const CAPY=1490; // height of the captions
