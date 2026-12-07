/**
 * Official TMS YouTube episode sources.
 *
 * Only exact title/episode matches verified from TMS's public channel are
 * listed here. These are native YouTube embeds (no stream extraction or
 * proxying), and the list is intentionally sparse: absent episode mappings
 * are not guessed.
 */
const TMS_OFFICIAL_CHANNEL_ID = 'UCzGf0DdUJVrsbcWL3e_tK1Q';

const TMS_EPISODES: Record<string, Record<number, string>> = {
  // AniList: God Mars (3399) — official TMS playlist, available in Italy.
  '3399': {
    1: 't-hDE2SCY2Y',
    2: 'Jhw9Jv6BDI0',
    3: 'ms2GkNcahuo',
  },
  // AniList: Sonic X (1816) — TMS official channel's EP01 and EP27.
  '1816': {
    1: '9CGih4gMRlk',
    27: 'WkRmNHUgIVk',
  },
  // AniList: Sonic X Season 2 (129610) — TMS total-series EP53 = season EP01.
  '129610': {
    1: '7blfEcxZ_U8',
  },
};

export function addOfficialTmsSource(
  servers: any[],
  animeId: string | number,
  episode: number,
  language: string,
): any[] {
  if (language !== 'sub') return servers;

  const videoId = TMS_EPISODES[String(animeId)]?.[Number(episode)];
  if (!videoId) return servers;

  const server = {
    name: 'TMS Official',
    channelId: TMS_OFFICIAL_CHANNEL_ID,
    sources: [
      {
        type: 'embed',
        url: `https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1`,
      },
    ],
  };

  return [...servers.filter((item: any) => item?.name !== server.name), server];
}
