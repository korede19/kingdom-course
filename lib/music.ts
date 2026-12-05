export type Album = { slug: string; title: string; cover: string; downloadUrl: string };

const cover = (slug: string) => `/images/music/${slug}.jpg`;

/** Free downloads, hosted as Dropbox folders. Titles follow the original site's wording. */
export const ALBUMS: Album[] = [
  {
    slug: "gospel-standard",
    title: "Gospel Standard",
    cover: cover("gospel-standard"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/wdvfvmut1oenkljw48f04/h?rlkey=ca2uskvh38selbzhivjdz7k2m&dl=0",
  },
  {
    slug: "sings-pop-opera",
    title: "Sings Pop/Opera",
    cover: cover("sings-pop-opera"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/9c3xotoamv0lanuecp23u/h?rlkey=lokfrgtc5ecvl34fh2zb3j0vv&dl=0",
  },
  {
    slug: "heart-to-heart",
    title: "Heart To Heart",
    cover: cover("heart-to-heart"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/vxjk4kwsqabnhaeyh22wi/h?rlkey=8217q9pwflskuplu1njikmlcz&dl=0",
  },
  {
    slug: "sings-broadway",
    title: "Sings Broadway",
    cover: cover("sings-broadway"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/ejfxgu2ium9ivskm7gogy/h?rlkey=od0joj12f8sj9oaot6a3382d9&dl=0",
  },
  {
    slug: "christmas-spirit",
    title: "Christmas Spirit",
    cover: cover("christmas-spirit"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/84rl0zowd7mhdi4dnpmh8/h?rlkey=t31bixew68vu9xuy3n822y8dd&dl=0",
  },
  {
    slug: "original-country-music",
    title: "Original Country Music",
    cover: cover("original-country-music"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/wanx132pddj4zmyhd1kqt/h?rlkey=lw0titqz0jqw9ggkdjyfi2k9s&dl=0",
  },
  {
    slug: "songs-for-life-priceless",
    title: "Songs For Life, Priceless",
    cover: cover("songs-for-life-priceless"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/b8qc3ofont4npx9e48kyq/h?rlkey=zxxkj1a785gop6q7ve81qtqzs&dl=0",
  },
  {
    slug: "songs-for-life-parodies",
    title: "Songs For Life, Parodies",
    cover: cover("songs-for-life-parodies"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/oi76agqdjq637qkw9awkj/h?rlkey=kdw1h5dz36z157mgjvg1ud1w4&dl=0",
  },
  {
    slug: "acoustic-live",
    title: "Acoustic Live",
    cover: cover("acoustic-live"),
    downloadUrl:
      "https://www.dropbox.com/scl/fo/f8btjy78wjfhyrqql84ok/h?rlkey=aayx6l3k4fs26g7592h1a6cka&dl=0",
  },
];
