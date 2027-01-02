import cliffs from '../assets/photos/communities/superstition-dutchman.jpg';
import blossomDutch from '../assets/photos/communities/blossom-dutch-aerial.jpg';
import blossomEntrance from '../assets/photos/communities/blossom-entrance.jpg';
import radianceMonument from '../assets/photos/communities/radiance-monument.jpg';
import queenCreekHall from '../assets/photos/communities/queen-creek-town-hall.jpg';
import encanterraClub from '../assets/photos/communities/encanterra-la-casa.jpg';
import lasSendasPhoto from '../assets/photos/communities/las-sendas.jpg';
import mountainBridgePhoto from '../assets/photos/communities/mountain-bridge.jpg';
import agritopiaPhoto from '../assets/photos/communities/agritopia.jpg';
import powerRanchPhoto from '../assets/photos/communities/power-ranch.jpg';
import harvestPhoto from '../assets/photos/communities/harvest-queen-creek.jpg';
import eastmarkPhoto from '../assets/photos/communities/eastmark-great-park.jpg';
import ocotilloPhoto from '../assets/photos/communities/ocotillo-aerial.jpg';
import fultonRanchPhoto from '../assets/photos/communities/fulton-ranch-aerial.jpg';
import mesaPhoto from '../assets/photos/communities/mesa.jpg';
import gilbertPhoto from '../assets/photos/communities/gilbert.jpg';
import chandlerPhoto from '../assets/photos/communities/chandler.jpg';
import sanTanValleyPhoto from '../assets/photos/communities/san-tan-valley.jpg';
import tempePhoto from '../assets/photos/communities/tempe.jpg';
import scottsdalePhoto from '../assets/photos/communities/scottsdale.jpg';
import phoenixPhoto from '../assets/photos/communities/phoenix.jpg';
import paradiseValleyPhoto from '../assets/photos/communities/paradise-valley.jpg';
import surprisePhoto from '../assets/photos/communities/surprise.jpg';
import goodyearPhoto from '../assets/photos/communities/goodyear.jpg';
import type { ImageMetadata } from 'astro';

export type PlacePhoto = {
  src: ImageMetadata;
  alt: string;
  /** Visible credit, for example "Beyond My Ken" or "Brookfield Residential, blossomrock.com". */
  credit: string;
  /** commons keeps the license line. builder is a copyrighted builder photo, permission pending. own is Dan's photo. naip is public-domain USDA NAIP imagery. */
  creditKind: 'commons' | 'builder' | 'own' | 'naip';
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  /** Visible source name. Commons photos default to Wikimedia Commons. NAIP photos use USGS. */
  sourceLabel?: string;
  /** Visible caption under the hero. Nearby fallbacks say the photo is not inside the community. */
  caption?: string;
  /** CSS object-position. Gilbert uses top so the water tower stays in frame. */
  objectPosition?: string;
};

/** Superstition Mountains from Lost Dutchman State Park, north of Apache Junction. City hero only. */
export const superstitionCliffs: PlacePhoto = {
  src: cliffs,
  alt: 'The Superstition Mountains from Lost Dutchman State Park, north of Apache Junction, Arizona. Not a home for sale.',
  credit: 'Beyond My Ken',
  creditKind: 'commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:2021_Superstition_Mountains_from_Lost_Dutchman_State_Park_2.jpg',
};

export const blossomClubhouse: PlacePhoto = {
  src: blossomDutch,
  alt: 'Aerial of The Dutch clubhouse, pool, and lake at Blossom Rock in Apache Junction. Builder photo, not a listing.',
  credit: 'Brookfield Residential, blossomrock.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl: 'https://www.blossomrock.com/',
};

export const blossomEntry: PlacePhoto = {
  src: blossomEntrance,
  alt: 'Blossom Rock entry monument in Apache Junction, with the Superstition Mountains behind it. Builder photo, not a listing.',
  credit: 'Brookfield Residential, blossomrock.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl: 'https://www.blossomrock.com/',
};

export const radianceEntry: PlacePhoto = {
  src: radianceMonument,
  alt: 'Radiance entry monument with the community streetscape and mountains behind it. Builder photo, not a listing.',
  credit: 'D.R. Horton, drhorton.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl: 'https://www.drhorton.com/arizona/phoenix/apache-junction/radiance-at-superstition-vistas',
};

export const lasSendasHero: PlacePhoto = {
  src: lasSendasPhoto,
  alt: 'Usery Mountain and the Sonoran Desert at Usery Mountain Regional Park in East Mesa, Arizona, next to Las Sendas. Not a home for sale.',
  caption: 'Usery Mountain Regional Park, next to Las Sendas in East Mesa. Nearby scenery, not inside Las Sendas.',
  credit: 'Z Glyph',
  creditKind: 'commons',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Usery_Park_from_Levee_Trail,_Mesa_AZ,_May_2015_-_panoramio.jpg',
};

export const mountainBridgeHero: PlacePhoto = {
  src: mountainBridgePhoto,
  alt: 'The Superstition Mountains rising above the desert in East Mesa, Arizona, near Mountain Bridge. Not a home for sale.',
  caption: 'The Superstition Mountains from East Mesa, near Mountain Bridge. Nearby scenery, not inside Mountain Bridge.',
  credit: 'Z Glyph',
  creditKind: 'commons',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Superstition_Range,_March_2014_-_panoramio.jpg',
};

export const agritopiaHero: PlacePhoto = {
  src: agritopiaPhoto,
  alt: "Joe's Farm Grill restaurant in the Agritopia neighborhood of Gilbert, Arizona. Not a home for sale.",
  caption: "Joe's Farm Grill in Agritopia, Gilbert.",
  credit: 'Aaron Burr',
  creditKind: 'commons',
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Joe%27s_Farm_Grill_restaurant_(4518925123).jpg',
};

export const powerRanchHero: PlacePhoto = {
  src: powerRanchPhoto,
  alt: 'A lake, walking path and bench at The Barn and Trailside Community Park in Power Ranch, Gilbert, Arizona. Not a home for sale.',
  caption: 'A lake at The Barn and Trailside Community Park in Power Ranch, Gilbert.',
  credit: 'Jack CameraMan',
  creditKind: 'commons',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Barn_%5E_Trailside_Community_Park_in_Power_Ranch_-_panoramio_(19).jpg',
};

export const harvestHero: PlacePhoto = {
  src: harvestPhoto,
  alt: 'Rows of olive trees at the Queen Creek Olive Mill in Queen Creek, Arizona, with mountains in the background. Not a home for sale.',
  caption: 'Olive grove at the Queen Creek Olive Mill, Queen Creek. Nearby scenery, not inside Harvest.',
  credit: 'Beyond My Ken',
  creditKind: 'commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Olive_grove_of_the_Queen_Creek_Olive_Mill.jpg',
};

export const ocotilloHero: PlacePhoto = {
  src: ocotilloPhoto,
  alt: 'Aerial view of lakes, golf course fairways and homes in Ocotillo, Chandler, Arizona. Not a home for sale.',
  caption: 'Lakes, golf course fairways and homes in Ocotillo, Chandler.',
  credit: 'USDA NAIP',
  creditKind: 'naip',
  license: 'Public domain',
  licenseUrl: 'https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits',
  sourceLabel: 'USGS',
  sourceUrl:
    'https://www.usgs.gov/centers/eros/science/usgs-eros-archive-aerial-photography-national-agriculture-imagery-program-naip',
};

export const fultonRanchHero: PlacePhoto = {
  src: fultonRanchPhoto,
  alt: 'Aerial view of The Island at Fulton Ranch, surrounded by a lake and connected by bridges, in Chandler, Arizona. Not a home for sale.',
  caption: 'The Island at Fulton Ranch, surrounded by a lake and connected by bridges.',
  credit: 'USDA NAIP',
  creditKind: 'naip',
  license: 'Public domain',
  licenseUrl: 'https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits',
  sourceLabel: 'USGS',
  sourceUrl:
    'https://www.usgs.gov/centers/eros/science/usgs-eros-archive-aerial-photography-national-agriculture-imagery-program-naip',
};

export const eastmarkHero: PlacePhoto = {
  src: eastmarkPhoto,
  alt: 'Eastmark Great Park playground, shade sails, and palm trees at twilight in Mesa, Arizona',
  caption: 'Eastmark Great Park at twilight, Mesa, Arizona. Photo by Dan Shelhamer.',
  credit: 'Dan Shelhamer',
  creditKind: 'own',
  license: '',
  licenseUrl: '',
  sourceUrl: '/communities/eastmark/',
};

export const guideHeroes: Record<string, PlacePhoto> = {
  eastmark: eastmarkHero,
  'blossom-rock': blossomClubhouse,
  'radiance-at-superstition-vistas': radianceEntry,
  'las-sendas': lasSendasHero,
  'mountain-bridge': mountainBridgeHero,
  agritopia: agritopiaHero,
  'power-ranch': powerRanchHero,
  'harvest-queen-creek': harvestHero,
  ocotillo: ocotilloHero,
  'fulton-ranch': fultonRanchHero,
};

export const communityCardPhotos: Record<string, PlacePhoto> = {
  '/communities/blossom-rock/': blossomEntry,
  '/communities/radiance-at-superstition-vistas/': radianceEntry,
};

/** Queen Creek Historic Town Hall. City hero only. */
export const queenCreekTownHall: PlacePhoto = {
  src: queenCreekHall,
  alt: 'Queen Creek Historic Town Hall at 22350 South Ellsworth Road in Queen Creek, Arizona. Not a home for sale.',
  credit: 'Beyond My Ken',
  creditKind: 'commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  sourceUrl:
    'https://commons.wikimedia.org/wiki/File:2021_Queen_Creek_Historic_Town_Hall_from_east,_main_entrance.jpg',
};

/** La Casa club and golf course at Encanterra. Neighborhood photo only. */
export const encanterraLaCasa: PlacePhoto = {
  src: encanterraClub,
  alt: 'La Casa club and the golf course at Encanterra in Queen Creek, Arizona. Builder photo, not a listing.',
  credit: 'Shea Homes, sheahomes.com',
  creditKind: 'builder',
  license: '',
  licenseUrl: '',
  sourceUrl:
    'https://www.sheahomes.com/new-homes/arizona/phoenix-area/queen-creek/encanterra-a-trilogy-resort-community',
};

export const cityHeroes: Record<string, PlacePhoto> = {
  'apache-junction': superstitionCliffs,
  'queen-creek': queenCreekTownHall,
  mesa: {
    src: mesaPhoto,
    alt: 'Downtown Mesa, Arizona, showing the Mesa Arts Center and nearby buildings along Main Street. Not a home for sale.',
    caption: 'Downtown Mesa, with the Mesa Arts Center.',
    credit: 'Ixnayonthetimmay',
    creditKind: 'commons',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Downtown_Mesa_Arizona.jpg',
  },
  gilbert: {
    src: gilbertPhoto,
    alt: 'The Gilbert Water Tower and Water Tower Plaza in downtown Gilbert, Arizona. Not a home for sale.',
    caption: 'The Gilbert Water Tower in downtown Gilbert.',
    credit: 'Cygnusloop99',
    creditKind: 'commons',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gilbert_Watertower_-_NEC_-_2009-09-14.jpg',
    objectPosition: 'center top',
  },
  chandler: {
    src: chandlerPhoto,
    alt: 'The front entrance of Chandler Center for the Arts in downtown Chandler, Arizona. Not a home for sale.',
    caption: 'Chandler Center for the Arts in downtown Chandler.',
    credit: 'Peterwchen',
    creditKind: 'commons',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chandler_Center_for_the_Arts-Front_Entrance.jpg',
  },
  'san-tan-valley': {
    src: sanTanValleyPhoto,
    alt: 'The San Tan Mountains seen from the hills of Queen Creek, Arizona, near San Tan Valley. Not a home for sale.',
    caption: 'The San Tan Mountains, seen from the hills of Queen Creek. Nearby scenery, not a photo taken in San Tan Valley.',
    credit: 'Beyond My Ken',
    creditKind: 'commons',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:San_Tan_Mountains_2.jpg',
  },
  tempe: {
    src: tempePhoto,
    alt: 'The downtown Tempe skyline with "A" Mountain, seen from the Tempe Buttes in Tempe, Arizona. Not a home for sale.',
    caption: 'Downtown Tempe and "A" Mountain.',
    credit: 'Siphonophora',
    creditKind: 'commons',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tempe_AZ_Skyline_August_2023.jpg',
  },
  scottsdale: {
    src: scottsdalePhoto,
    alt: 'Downtown Scottsdale, Arizona, viewed from Camelback Mountain, with a saguaro cactus in the foreground. Not a home for sale.',
    caption: 'Downtown Scottsdale, viewed from Camelback Mountain.',
    credit: 'Quintin Soloviev',
    creditKind: 'commons',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Scottsdale,_Arizona_(cropped).jpg',
  },
  phoenix: {
    src: phoenixPhoto,
    alt: 'Downtown Phoenix, Arizona, skyline seen from the air looking northeast, with mountains behind. Not a home for sale.',
    caption: 'Downtown Phoenix from the air.',
    credit: 'DPPed',
    creditKind: 'commons',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Downtown_Phoenix_Aerial_Looking_Northeast.jpg',
  },
  'paradise-valley': {
    src: paradiseValleyPhoto,
    alt: 'Mummy Mountain above desert landscaping and palms in Paradise Valley, Arizona. Not a home for sale.',
    caption: 'Mummy Mountain in Paradise Valley.',
    credit: 'Richard N Horne',
    creditKind: 'commons',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mummy_Mountain_in_Paradise_Valley,_Arizona.jpg',
  },
  surprise: {
    src: surprisePhoto,
    alt: 'The baseball field at Surprise Stadium in Surprise, Arizona, during spring training. Not a home for sale.',
    caption: 'Surprise Stadium during spring training.',
    credit: 'Chew',
    creditKind: 'commons',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Surprise_Stadium_during_Spring_Training_(2023).jpg',
  },
  goodyear: {
    src: goodyearPhoto,
    alt: 'Goodyear City Hall and the Civic Square monument sign framed by palm trees in Goodyear, Arizona. Not a home for sale.',
    caption: 'Goodyear City Hall and Civic Square in Goodyear, Arizona.',
    credit: 'RandomMainstream',
    creditKind: 'commons',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Goodyear_City_Hall_2023.jpg',
  },
};

export const neighborhoodPhotos: Record<string, PlacePhoto> = {
  encanterra: encanterraLaCasa,
};
