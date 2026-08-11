import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadArchivoNarrow} from '@remotion/google-fonts/ArchivoNarrow';

const {fontFamily: poppinsFamily} = loadPoppins('normal', {
  weights: ['400', '500', '600'],
});
const {fontFamily: interFamily} = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
});
const {fontFamily: archivoFamily} = loadArchivoNarrow('normal', {
  weights: ['400', '500'],
});

export const LOADED_FONTS = {
  poppins: poppinsFamily,
  inter: interFamily,
  archivoNarrow: archivoFamily,
};
