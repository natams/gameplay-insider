const AFF={};

const LOGOS={};

const REVIEWS={};

const COL={flutter:'#0e82ff',entain:'#bc50ff',evoke:'#ff308a',bet365:'#19c37d',betfred:'#ff5a36',rank:'#f5b400',leo:'#ff8a3d',fdj:'#4f6bff'};

const GROUPS=[
{id:'flutter',n:'Flutter Entertainment',hq:'Dublin, Ireland',blurb:'One of the world\u2019s largest online betting groups, and owner of three of the UK’s best known betting brands plus Tombola.',facts:[
['Dan Taylor became group chief executive on 1 October 2026.','https://casinobeats.com/2026/10/20/flutter-to-cut-up-to-1400-uk-ireland-jobs-as-higher-gambling-duties-bite/'],
['Plans to cut up to 1,400 jobs in its UK and Ireland division, out of around 9,000.','https://sbcnews.co.uk/sportsbook/2026/10/20/flutter-cuts-1400-uki-jobs/'],
['Up to 100 Paddy Power shops have been under closure review.','https://casinobeats.com/2026/10/20/flutter-to-cut-up-to-1400-uk-ireland-jobs-as-higher-gambling-duties-bite/']]},
{id:'entain',n:'Entain',hq:'London listed',blurb:'FTSE 100 group behind Ladbrokes and Coral on the high street and online, plus bingo and casino brands. In the US it co owns BetMGM with MGM Resorts, but not in the UK.',facts:[
['Underlying EBITDA fell 2% to £479m in the first half of 2026 as the higher UK tax bill offset revenue growth.','https://www.casinos.com/uk/news/entain-s-earnings-fall-as-uk-gambling-tax-bites-into-profits'],
['Rolled out its own Group BetStation terminals across every Ladbrokes and Coral shop in the UK and Ireland in 2025.','https://www.entaingroup.com/news-insights/latest-news/2025/entain-completes-full-rollout-of-group-betstation-across-all-uk-and-ireland-retail-locations/'],
['Launched a Racing Bet Builder on all UK and Irish racing for Ladbrokes and Coral.','https://www.entaingroup.com/news-insights/latest-news/2026/entain-launches-pioneering-racing-bet-builder-for-ladbrokes-and-coral/']]},
{id:'evoke',n:'Evoke',hq:'Gibraltar',blurb:'Formerly 888 Holdings, which bought William Hill’s UK business in 2022. Being taken over by Bally’s Intralot.',facts:[
['Takeover by Bally’s Intralot, worth about £243m, is expected to complete on 1 January 2027.','https://www.casino.org/news/ballys-intralots-328m-evoke-takeover-set-to-complete-on-new-years-day/'],
['Started closing around 200 William Hill shops from May 2026.','https://www.ajbell.co.uk/news/articles/press-evoke-nears-takeover-us-casino-firm-ballys-sunday-times'],
['888casino returned to growth in the UK, according to the company.','https://www.ajbell.co.uk/news/articles/evoke-mulls-sale-amid-revenue-decline-uk-gambling-tax-crackdown']]},
{id:'bet365',n:'bet365',hq:'Stoke on Trent',blurb:'Privately owned and online only, so its UK cuts land in offices rather than shops.',facts:[
['Cutting around 340 roles, about 300 of them at its Stoke on Trent headquarters.','https://affpapa.com/bet365-to-cut-340-jobs-across-european-operations/'],
['Employs about 10,000 people across the UK and Europe.','https://www.casinos.com/uk/news/bet365-to-cut-3-4-of-workforce-as-uk-gambling-tax-rises-bite']]},
{id:'betfred',n:'Betfred',hq:'Warrington',blurb:'Family run bookmaker started by brothers Fred and Peter Done in 1967.',facts:[
['Shop estate shrinking to around 1,000 after more than 200 closures in 2026.','https://focusgn.com/betfred-job-cuts-tax-pressure'],
['Petfre (Gibraltar) Limited, operator of betfred.com, agreed a £900,000 settlement in June 2026.','https://cms.law/en/gbr/legal-updates/gambling-commission-targets-software-suppliers-and-operators-in-latest-enforcement-round']]},
{id:'rank',n:'The Rank Group',hq:'London listed',blurb:'Owner of Grosvenor casinos and Mecca bingo, both in venues and online, plus Enracha in Spain.',facts:[
['Net gaming revenue rose 6% to £834.1m in the year to June 2026, and underlying operating profit rose 21% to £78.6m.','https://sbcnews.co.uk/igaming/2026/08/13/rank-group-fy-26-27-results/'],
['Mecca online grew 7% year on year in the first quarter of 2026/27.','https://sbcnews.co.uk/europe/uk/2026/10/15/rank-group-q1-trading/']]},
{id:'leo',n:'LeoVegas Group',hq:'Owned by MGM Resorts',blurb:'Swedish operator bought by MGM Resorts, which runs BetMGM in the UK separately from the US joint venture.',facts:[
['Launched its in house Tiger sportsbook in the UK in August 2026 across BetMGM, LeoVegas and BetUK.','https://www.gambling.com/uk/news/leovegas-launches-tiger-sportsbook-in-the-uk'],
['BetMGM is Newcastle United’s official UK and European betting partner.','https://attachment.news.eu.nasdaq.com/ab0ad1e835759c6184c5e9c2208e18e62']]},
{id:'fdj',n:'FDJ United',hq:'Paris area, France',blurb:'The French lottery group that bought Kindred, the owner of Unibet and 32Red.',facts:[
['Completed its €2.5bn purchase of Kindred in October 2024.','https://sbcnews.co.uk/sportsbook/2026/02/17/fdj-parions-unibet/'],
['Ruled out pulling Unibet from the UK in April 2026, despite a weak first quarter.','https://www.thelines.com/uk/legal-betting/fdj-backs-uk-market-despite-unibet-struggles-and-tax-pressure/']]}
];

const BRANDS=[
['paddy-power','Paddy Power','flutter',['Sports','Casino']],
['betfair','Betfair','flutter',['Exchange','Sports','Casino']],
['sky-bet','Sky Bet','flutter',['Sports','Casino']],
['tombola','Tombola','flutter',['Bingo']],
['ladbrokes','Ladbrokes','entain',['Sports','Casino']],
['coral','Coral','entain',['Sports','Casino']],
['gala','Gala','entain',['Bingo','Casino']],
['foxy-bingo','Foxy Bingo','entain',['Bingo']],
['partycasino','PartyCasino','entain',['Casino']],
['partypoker','partypoker','entain',['Poker']],
['william-hill','William Hill','evoke',['Sports','Casino']],
['888casino','888casino','evoke',['Casino']],
['mr-green','Mr Green','evoke',['Casino']],
['bet365','bet365','bet365',['Sports','Casino']],
['betfred','Betfred','betfred',['Sports','Casino']],
['grosvenor','Grosvenor','rank',['Casino']],
['mecca','Mecca','rank',['Bingo']],
['betmgm','BetMGM','leo',['Casino','Sports']],
['leovegas','LeoVegas','leo',['Casino','Sports']],
['betuk','BetUK','leo',['Sports','Casino']],
['unibet','Unibet','fdj',['Sports','Casino']],
['32red','32Red','fdj',['Casino']]
].map(b=>({id:b[0],n:b[1],g:b[2],t:b[3]}));

const TESTS=['UKGC licence checked on the public register','Sign up and age checks','Deposit methods and limits','Withdrawal speed, timed','Live chat and email support, timed','Safer gambling tools','Bonus terms under the 2026 rules'];
const WEIGHTS=[['Payout speed',25],['Safer gambling tools',20],['Bonus fairness',15],['Customer support',15],['Game range',15],['Site and app',10]];

const GAMES=[
{n:'Starburst',p:'NetEnt',m:'10 lines, pays both ways',v:'Low',f:'Expanding wilds on the middle reels lock in place for a re spin.',s:'star',c:'#2a1660'},
{n:'Gonzo’s Quest',p:'NetEnt',m:'Avalanche reels',v:'Medium',f:'Winning symbols crumble away and new ones fall in, with a multiplier that climbs.',s:'gem',c:'#3a2a10'},
{n:'Book of Dead',p:'Play’n GO',m:'10 lines',v:'High',f:'Free spins pick one special symbol that expands to fill whole reels.',s:'book',c:'#3d1f0c'},
{n:'Sweet Bonanza',p:'Pragmatic Play',m:'Pays anywhere, tumble',v:'High',f:'Eight or more matching symbols anywhere pay, and free spins add multiplier bombs.',s:'candy',c:'#4b0f2e'},
{n:'Gates of Olympus',p:'Pragmatic Play',m:'Pays anywhere, tumble',v:'High',f:'Zeus drops random multipliers onto tumbling wins.',s:'bolt',c:'#14206b'},
{n:'Big Bass Bonanza',p:'Pragmatic Play',m:'10 lines',v:'',f:'In free spins the fisherman wild collects the cash values on fish symbols.',s:'fish',c:'#0b3448'},
{n:'Bonanza',p:'Big Time Gaming',m:'Megaways, up to 117,649 ways',v:'High',f:'The original Megaways slot: reel heights change on every spin.',s:'gem',c:'#33220c'},
{n:'Rainbow Riches',p:'Barcrest',m:'Classic UK slot',v:'',f:'A pub classic with three bonus features, including Road to Riches.',s:'clover',c:'#0e3a22'},
{n:'Fishin’ Frenzy',p:'Blueprint Gaming',m:'10 lines',v:'',f:'Fisherman symbols collect fish money values during free spins.',s:'fish',c:'#0a3040'},
{n:'Mega Moolah',p:'Games Global',m:'Progressive jackpot',v:'',f:'Any spin can trigger a wheel with four progressive jackpots.',s:'crown',c:'#3a2a00'}
];

const SYM={
seven:'<svg viewBox="0 0 64 64"><path d="M14 12h36v8L32 54H20l17-32H14z" fill="#ff4b3e" stroke="#7a120c" stroke-width="3" stroke-linejoin="round"/></svg>',
cherry:'<svg viewBox="0 0 64 64"><path d="M22 40c4-14 10-24 22-30M42 42c0-14 0-22 2-32" fill="none" stroke="#1f7a3a" stroke-width="4" stroke-linecap="round"/><path d="M44 10c6 0 12 4 12 4s-6 4-12 0" fill="#2e9d55"/><circle cx="20" cy="44" r="12" fill="#e0241a"/><circle cx="42" cy="46" r="11" fill="#ff4b3e"/><circle cx="16" cy="40" r="3" fill="#fff" opacity=".7"/></svg>',
bell:'<svg viewBox="0 0 64 64"><path d="M32 8c-11 0-16 9-16 20v10l-6 8h44l-6-8V28c0-11-5-20-16-20z" fill="#f3c64f" stroke="#8a6200" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="52" r="5" fill="#8a6200"/></svg>',
gem:'<svg viewBox="0 0 64 64"><path d="M12 24l10-12h20l10 12-20 28z" fill="#45d6c0" stroke="#0b6b5c" stroke-width="3" stroke-linejoin="round"/><path d="M12 24h40M22 12l10 40 10-40" fill="none" stroke="#0b6b5c" stroke-width="2"/></svg>',
crown:'<svg viewBox="0 0 64 64"><path d="M10 46l-2-28 13 12 11-18 11 18 13-12-2 28z" fill="#f3c64f" stroke="#8a6200" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="46" width="44" height="8" rx="2" fill="#d9a520" stroke="#8a6200" stroke-width="3"/></svg>',
star:'<svg viewBox="0 0 64 64"><path d="M32 6l7.6 16.4L58 25l-13 12.6L48 56 32 47.2 16 56l3-18.4L6 25l18.4-2.6z" fill="#b48cff" stroke="#4b2a8a" stroke-width="3" stroke-linejoin="round"/></svg>',
book:'<svg viewBox="0 0 64 64"><rect x="12" y="8" width="40" height="48" rx="4" fill="#c8862a" stroke="#5a3410" stroke-width="3"/><path d="M32 18l8 14-8 14-8-14z" fill="#f3c64f"/></svg>',
candy:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="16" fill="#ff7ab0" stroke="#a3144f" stroke-width="3"/><path d="M16 32L4 24v16zM48 32l12-8v16z" fill="#ffb3d1" stroke="#a3144f" stroke-width="3" stroke-linejoin="round"/><path d="M24 24c6 4 10 12 16 16" stroke="#fff" stroke-width="3" fill="none"/></svg>',
bolt:'<svg viewBox="0 0 64 64"><path d="M36 4L14 36h14l-4 24 26-36H36z" fill="#ffe066" stroke="#8a6200" stroke-width="3" stroke-linejoin="round"/></svg>',
fish:'<svg viewBox="0 0 64 64"><path d="M6 32c10-14 30-16 42-4l10-8v24l-10-8C36 48 16 46 6 32z" fill="#5fc6e6" stroke="#0d5f7a" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="30" r="3" fill="#0d5f7a"/></svg>',
clover:'<svg viewBox="0 0 64 64"><g fill="#3fbf6a" stroke="#14602f" stroke-width="3"><circle cx="24" cy="22" r="10"/><circle cx="40" cy="22" r="10"/><circle cx="24" cy="38" r="10"/><circle cx="40" cy="38" r="10"/></g><path d="M32 40c2 8 6 14 12 18" stroke="#14602f" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'
};
const REEL=['seven','cherry','bell','gem','crown','star'];
