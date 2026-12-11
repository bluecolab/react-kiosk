import type { ImageSourcePropType } from 'react-native';

/*
 * Gallery photo descriptions (alt text)
 *
 * Screen readers read each photo's `alt` aloud, so write it for someone who
 * can't see the image.
 *
 * Some quick notes to help write more concise descriptions:
 * - Say who is in the photo and what is happening: "Ada monitoring Choate Pond".
 * - Keep it to one short sentence, don't start with "Photo of" or "Image of".
 * - Never use the file name. If you don't know what a photo shows, leave it as
 *   '' and the gallery will read "Gallery photo 12 of 127" instead.
 */
export interface GalleryImage {
    source: ImageSourcePropType;
    /** Description for screen readers. '' = not written yet. */
    alt: string;
}
// cspell:ignore Bluco

export const images: GalleryImage[] = [
    {
        source: require('@/assets/images/gallery/gallery-issue-216.jpg'),
        alt: 'Silas Walking',
    },
    // Water Walk, November 21, 2026 (#195)
    {
        source: require('@/assets/images/gallery/waterwalk-2026-1.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/waterwalk-2026-2.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/waterwalk-2026-3.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/waterwalk-2026-4.jpg'),
        alt: 'BlueColab and Gang Taking Water Walk',
    },
    {
        source: require('@/assets/images/gallery/waterwalk-2026-5.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/waterwalk-2026-6.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/waterwalk-2026-7.jpg'),
        alt: '',
    },

    {
        source: require('@/assets/images/gallery/spring2026team.jpg'),
        alt: 'Spring 2026 team',
    },

    {
        source: require('@/assets/images/gallery/R2K2025-waterwalk-1.jpg'),
        alt: 'The Water Walk team in October 2025',
    },

    {
        source: require('@/assets/images/gallery/R2K2025-waterwalk-2.jpg'),
        alt: 'The Water Walk across Pace University in October 2025',
    },

    {
        source: require('@/assets/images/gallery/GaleEpsteinEvent.jpg'),
        alt: 'Gale Epstein event',
    },

    {
        source: require('@/assets/images/gallery/PXL_20240905_185118287.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/2025 GEC Team copy.jpg'),
        alt: '2025 GEC team',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250912_210655425.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20251015_200154317.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250919_181307756.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/Crotter Skyler copy.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/original_a941db8d-379a-4dfe-adf5-9dd136bf8010_PXL_20251003_184924169.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250807_165906491.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250411_174108771.RAW-01.MP.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250324_175945743.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241004_184946664.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250926_185038202.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241025_173344823.RAW-01.MP.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240716_143831193.RAW-01.MP.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240927_172615932.RAW-01.MP.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250407_182820452.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241025_193241698.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241004_182413666.RAW-01.MP.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241018_183426097.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20251003_180210674.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250407_184316567.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241004_184038366.RAW-01.MP.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241025_175323985.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241025_173724692.RAW-01.MP.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250912_203625954.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241018_180445538.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20251003_183245209.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250724_173604514.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241025_181441897.RAW-01.MP.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240810_142054495.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20241025_164018940.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250529_164846061.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250724_181946501.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240801_151857894.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20251015_190149691.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20251003_183200073.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250724_155408201.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250722_161258960.RAW-01.MP.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250926_182242928.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20251015_151859241.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20250529_163317009.RAW-01.COVER.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20251003_184245765.RAW-01.COVER-EDIT.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/trio-at-colab.jpg'),
        alt: 'Three team members at Blue CoLab',
    },
    {
        source: require('@/assets/images/gallery/original_474c2995-edb8-46db-87b4-947ea9e4e7c4_PXL_202403_002.jpg'),
        alt: '',
    },
    { source: require('@/assets/images/gallery/laser-sensor.jpeg'), alt: 'Laser sensor' },
    { source: require('@/assets/images/gallery/justin-kyle-.jpg'), alt: 'Justin and Kyle' },
    {
        source: require('@/assets/images/gallery/inspecting-platforms.jpeg'),
        alt: 'Inspecting platforms',
    },
    { source: require('@/assets/images/gallery/bc5-1.jpeg'), alt: '' },
    { source: require('@/assets/images/gallery/bc56.jpeg'), alt: '' },
    { source: require('@/assets/images/gallery/bc8.jpeg'), alt: '' },
    { source: require('@/assets/images/gallery/bc2.jpeg'), alt: '' },
    { source: require('@/assets/images/gallery/bc1-1.jpg'), alt: '' },
    {
        source: require('@/assets/images/gallery/andrew-demonstrating-sonde.jpeg'),
        alt: 'Andrew demonstrating a sonde',
    },
    {
        source: require('@/assets/images/gallery/Xander-ossining-lab-2.jpg'),
        alt: 'Xander at the Ossining lab',
    },
    { source: require('@/assets/images/gallery/Xander-et-al.jpg'), alt: 'Xander and teammates' },
    {
        source: require('@/assets/images/gallery/Water-story-teammates.jpeg'),
        alt: 'Water Story teammates',
    },
    { source: require('@/assets/images/gallery/Vinni-Matt.jpg'), alt: 'Vinni and Matt' },
    {
        source: require('@/assets/images/gallery/Shay-hand-raised-1000.jpg'),
        alt: 'Shay with a hand raised',
    },
    {
        source: require('@/assets/images/gallery/Shay-and-pizza-bernie-copy.jpg'),
        alt: 'Shay and Bernie',
    },
    {
        source: require('@/assets/images/gallery/Screenshot-2024-05-10-at-10.21.29 AM-a42a98e7e91dda65.png'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/Screen-Shot-2022-02-25-at-12.44.30-PM.png'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/Rowing-Choate-Leanne2.jpg'),
        alt: 'Leanne rowing on Choate Pond',
    },
    { source: require('@/assets/images/gallery/Rowing-Ada-4.jpg'), alt: 'Ada rowing' },
    {
        source: require('@/assets/images/gallery/RTKH2O-2024-co-2-copy-270457eab6f10d5c.jpg'),
        alt: '',
    },
    { source: require('@/assets/images/gallery/RED-NOSE-NYC.jpeg'), alt: '' },
    {
        source: require('@/assets/images/gallery/RED-NOSE-CoLab-PLV.jpg'),
        alt: '',
    },
    { source: require('@/assets/images/gallery/Pizza-baby.jpg'), alt: '' },
    {
        source: require('@/assets/images/gallery/PXL_20240503_191414386.RAW-01.COVER_-2d56c847ef5c120d.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240322_172735643.RAW-01.MP_.COVER_-501c4eb8506b64c3.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240315_190127488.RAW-01.MP_.COVER_-04375fb59af58716.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240315_181204662.RAW-01.COVER_-e70dcfea995cbff5.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240315_171828283.RAW-02.ORIGINAL-e330527a29b542bc.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240314_194959388.RAW-01.COVER_-f9908fc912088b8c.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20240308_202652778.RAW-01.MP_.COVER2_-2ca03ba937aed458.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20231027_164407718-1-8b68903a90d82664.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20231011_205711485-f829d06684228e79.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20231004_201227968-af8f8ff2b2b9fc63.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20231004_200709889-c4a7f33ac1d0e326.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20231004_1831536302-1b78496645a2d75f.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230921_201033596.PORTRAIT-cdd58cbc93304568.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230831_171322091-e9e582efe66dfd11.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230809_162320979.MP_-f1f62d2675ffc622.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230505_191146685-7a0723585cae14e8.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230505_191046238-8bc44fc47c3889e5.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230428_184441317-6506762d7a69c963.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230427_182817254.MP_-c57148e1bd363f27.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230331_194053814-ae8c3c933a85d657.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230331_175623199-a4b218a9891b8c35.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230328_203926833.MP_-94ec21793bff3eb5.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230325_152844734-9468d4f344d07c33.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/PXL_20230324_162905870-2f90272d5304e1e6.jpg'),
        alt: '',
    },
    {
        source: require('@/assets/images/gallery/Lounge-Leanne-forehead.jpeg'),
        alt: 'Leanne in the lounge',
    },
    { source: require('@/assets/images/gallery/Leanne-teach.jpg'), alt: 'Leanne teaching' },
    { source: require('@/assets/images/gallery/Kyle-hand.jpg'), alt: 'Kyle' },
    {
        source: require('@/assets/images/gallery/Justin-demonstrating-Ossining-2000.jpg'),
        alt: 'Justin giving a demonstration in Ossining',
    },
    {
        source: require('@/assets/images/gallery/Justin-and-Ada-382d6957b4040022.jpg'),
        alt: 'Justin and Ada',
    },
    { source: require('@/assets/images/gallery/JD-lab.jpeg'), alt: 'JD in the lab' },
    { source: require('@/assets/images/gallery/JD-building.jpeg'), alt: 'JD' },
    {
        source: require('@/assets/images/gallery/JD-and-Justing-weather.jpg'),
        alt: 'JD and Justin',
    },
    {
        source: require('@/assets/images/gallery/JD-and-Justin-weather-1500-45a6467fa130bd66.jpg'),
        alt: 'JD and Justin',
    },
    {
        source: require('@/assets/images/gallery/JD-Ossining-lab-2.jpg'),
        alt: 'JD at the Ossining lab',
    },
    {
        source: require('@/assets/images/gallery/High-school-workshop-copy.jpg'),
        alt: 'High school workshop',
    },
    {
        source: require('@/assets/images/gallery/Happly-Holiday-from-Blue-CoLab.jpeg'),
        alt: 'Happy holidays from Blue CoLab',
    },
    { source: require('@/assets/images/gallery/GE-delivery.jpeg'), alt: '' },
    {
        source: require('@/assets/images/gallery/CoLab-team-screenshot.jpg'),
        alt: 'The Blue CoLab team',
    },
    {
        source: require('@/assets/images/gallery/CoLab-team-boat.jpg'),
        alt: 'The Blue CoLab team on a boat',
    },
    {
        source: require('@/assets/images/gallery/CoLab-office-group-4-1080.jpg'),
        alt: 'A group in the Blue CoLab office',
    },
    { source: require('@/assets/images/gallery/CoLab-315.jpeg'), alt: '' },
    {
        source: require('@/assets/images/gallery/BluCo-group-Ossining-2000.jpg'),
        alt: 'The Blue CoLab group in Ossining',
    },
    {
        source: require('@/assets/images/gallery/Blue-CoLab-Hat-Day-copy.jpg'),
        alt: 'Blue CoLab Hat Day',
    },
    {
        source: require('@/assets/images/gallery/Bernie-CoLab-office-2-copy.jpg'),
        alt: 'Bernie in the Blue CoLab office',
    },
    { source: require('@/assets/images/gallery/Andrew-teaching-1.jpg'), alt: 'Andrew teaching' },
    { source: require('@/assets/images/gallery/Andreea-Cern.jpg'), alt: 'Andreea at CERN' },
    {
        source: require('@/assets/images/gallery/Ada_-monitoring-Choate-Pond.jpg'),
        alt: 'Ada monitoring Choate Pond',
    },
    { source: require('@/assets/images/gallery/Ada-roving-office.jpg'), alt: 'Ada' },
    {
        source: require('@/assets/images/gallery/Ada-reflected-autumn-1000.jpg'),
        alt: 'Ada in autumn',
    },
];
