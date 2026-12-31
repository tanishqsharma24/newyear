/* Landing page content & photo frames config.
 * To add permanent photos:
 * 1. Put your image files inside `public/photos/` (e.g., photo1.jpg)
 * 2. Update the `image` property below to '/photos/photo1.jpg'
 * You can also click any frame in the browser to preview a photo right away!
 */

export const WISH_CONTENT = {
  titleLine: 'Happy New Year',
  year: '2027',
  subtitlePrefix: 'to my ',
  subtitleScript: 'Meri Bhen',
  subtitleSuffix: ' — sisters from another mother',
  noteCard: {
    kicker: '✦ From My Heart to Yours',
    body: "Not by blood but tied this brother sister purest relation with a rakhi and love, you are a piece of my heart that I found in another soul. ❤️ No matter what life brings, I know I'll always have you by my side, someone who understands me, cares for me and makes everything feel a little better. I'm truly blessed to have you in my life, and I hope you never forget how special you are to me.",
    signoff: 'Love you endlessly, meri BHENN PERRUUUUUU AND ANSHIIIIIII! 🫂❤️',
  },
};

export const INITIAL_FRAMES = [
  {
    id: 1,
    number: '01',
    label: 'Partner in Crime',
    hint: 'Add photo 1',
    image: '/photos/partner-in-crime.jpg',
    objectPosition: 'center 88%',
    tint: 'linear-gradient(145deg, #fff6f9 0%, #f9dce7 100%)',
  },
  {
    id: 2,
    number: '02',
    label: 'First Rakshabandhan',
    hint: 'Add photo 2',
    image: '/photos/first-rakshabandhan.jpg',
    objectPosition: 'center 48%',
    tint: 'linear-gradient(145deg, #fff9fb 0%, #f6d1df 100%)',
  },
  {
    id: 3,
    number: '03',
    label: 'Meri Bhen ♡',
    hint: 'Add photo 3',
    image: '/photos/meri-bhen.jpg',
    objectPosition: 'center 42%',
    tint: 'linear-gradient(145deg, #fff2f6 0%, #f4c6d7 100%)',
  },
  {
    id: 4,
    number: '04',
    label: 'Forever Laughs',
    hint: 'Add photo 4',
    image: '/photos/forever-laughs.jpg',
    objectPosition: 'center 82%',
    tint: 'linear-gradient(145deg, #fff8fa 0%, #f7d5e2 100%)',
  },
  {
    id: 5,
    number: '05',
    label: 'Most Beautiful Sis-Bro Bond',
    hint: 'Add photo 5',
    image: '/photos/sis-bro-bond.jpg',
    objectPosition: '58% center',
    tint: 'linear-gradient(145deg, #fff5f8 0%, #f8dbe6 100%)',
  },
];
