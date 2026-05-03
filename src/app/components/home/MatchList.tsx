import { SectionHeader } from './SectionHeader';
import MatchCard from './MatchCard';

// ─── Real team logos from thesportsdb (free, no API key needed) ───────────────
const LOGOS = {
  manutd:    'https://www.thesportsdb.com/images/media/team/badge/xzqdr11517660252.png',
  mancity:   'https://www.thesportsdb.com/images/media/team/badge/vwjuws1593694999.png',
  real:      'https://www.thesportsdb.com/images/media/team/badge/xswqur1399499649.png',
  barcelona: 'https://www.thesportsdb.com/images/media/team/badge/xzqdr11517660252.png',
  psg:       'https://www.thesportsdb.com/images/media/team/badge/twwvur1421853438.png',
  bayern:    'https://www.thesportsdb.com/images/media/team/badge/tsqwry1448813215.png',
  juventus:  'https://www.thesportsdb.com/images/media/team/badge/uvuxyy1421853438.png',
  inter:     'https://www.thesportsdb.com/images/media/team/badge/xvuqyt1421853438.png',
  // League logos
  pl:        'https://www.thesportsdb.com/images/media/league/badge/i6o0kh1549879062.png',
  laliga:    'https://www.thesportsdb.com/images/media/league/badge/7onmyv1534768460.png',
  ucl:       'https://www.thesportsdb.com/images/media/league/badge/qwarxs1549879062.png',
  seriea:    'https://www.thesportsdb.com/images/media/league/badge/po7qv51549879062.png',
};

// Fallback to Wikipedia SVG logos (always available)
const WIKI = {
  manutd:    'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg',
  mancity:   'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
  real:      'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',
  barcelona: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
  psg:       'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg',
  bayern:    'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%E2%80%932017%29.svg',
  juventus:  'https://upload.wikimedia.org/wikipedia/commons/1/15/Juventus_FC_2017_icon_%28black%29.svg',
  inter:     'https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg',
};

const matches = [
  {
    homeTeam: { name: 'Manchester United', shortName: 'Man United', logo: WIKI.manutd,    score: 1 },
    awayTeam: { name: 'Manchester City',   shortName: 'Man City',   logo: WIKI.mancity,   score: 1 },
    status: 'LIVE' as const,
    minute: "65'",
    league: 'Premier League',
    leagueLogo: LOGOS.pl,
  },
  {
    homeTeam: { name: 'Real Madrid', shortName: 'Real Madrid', logo: WIKI.real,      score: 2 },
    awayTeam: { name: 'Barcelona',   shortName: 'Barcelona',   logo: WIKI.barcelona, score: 1 },
    status: '2ND' as const,
    minute: "78'",
    league: 'La Liga',
    leagueLogo: LOGOS.laliga,
  },
  {
    homeTeam: { name: 'PSG',    shortName: 'PSG',    logo: WIKI.psg,    score: 0 },
    awayTeam: { name: 'Bayern', shortName: 'Bayern', logo: WIKI.bayern, score: 1 },
    status: 'FT' as const,
    league: 'Champions League',
    leagueLogo: LOGOS.ucl,
  },
  {
    homeTeam: { name: 'Juventus', shortName: 'Juventus', logo: WIKI.juventus, score: 0 },
    awayTeam: { name: 'Inter',    shortName: 'Inter',    logo: WIKI.inter,    score: 0 },
    status: 'UPCOMING' as const,
    kickoff: '21:00',
    league: 'Serie A',
    leagueLogo: LOGOS.seriea,
  },
];

export function MatchList() {
  return (
    <div>
      <SectionHeader title="Important Matches" action="View All" />
      <div
        className="flex gap-3 overflow-x-auto"
        style={{ paddingLeft: 16, paddingRight: 16, paddingBottom: 4, scrollbarWidth: 'none' }}
      >
        {matches.map((m, i) => (
          <div key={i} style={{ minWidth: 280, flexShrink: 0 }}>
            <MatchCard {...m} />
          </div>
        ))}
      </div>
    </div>
  );
}
