// The case-study films, scene by scene. Every screen is the study's own image (public/work links to the
// site's public/assets/work). Every line is taken from the study, and each end card says what the project is.
// Mark boxes are in the image's own pixels.
import { FilmSpec } from './Film';

export const WIO: FilmSpec = {
  id: 'Wio',
  scenes: [
    { type: 'title', len: 72, tag: 'Wio Business · an account on hold', lines: ['“Please wait', 'another 24 hours.”'], sub: ['What businesses with frozen accounts report hearing, again and again.'] },
    {
      type: 'shot', len: 118, img: { src: 'work/harbor-thumb.png', w: 1588, h: 992 }, tag: 'The review, on screen',
      lines: ['Where the review', 'actually is.'], sub: ['Its stage, who holds it,', 'and when it last moved.'],
      marks: [{ b: { x: 432, y: 608, w: 946, h: 345 }, at: 26, n: '1' }, { b: { x: 432, y: 352, w: 946, h: 223 }, at: 48, n: '2' }],
      then: { at: 66, lines: ['Paused, and it', 'says on whom.'] },
    },
    {
      type: 'shot', len: 84, img: { src: 'work/harbor-clock.png', w: 1080, h: 96 }, tag: 'On every screen',
      lines: ["A clock that can't", 'quietly reset.'], marks: [{ b: { x: 40, y: 18, w: 372, h: 60 }, at: 24, pulse: true }], radius: 18,
    },
    {
      type: 'shot', len: 124, img: { src: 'work/harbor-slipped.png', w: 920, h: 790 }, tag: 'When the estimate slips',
      lines: ['Missed it?', 'Say so first.'], sub: ['The new range, what was', 'wrong before, the owner,', 'the next update.'],
      marks: [{ b: { x: 40, y: 40, w: 772, h: 82 }, at: 24, n: '1' }, { b: { x: 40, y: 304, w: 840, h: 358 }, at: 50, n: '2' }],
      push: { b: { x: 40, y: 304, w: 840, h: 358 }, at: 66, z: 1.35 },
    },
    {
      type: 'shot', len: 96, img: { src: 'work/wio-access.png', w: 640, h: 354 }, tag: 'During the hold',
      lines: ['What still works,', 'said up front.'], sub: ['And what is restricted,', 'before anyone has to ask.'],
      marks: [{ b: { x: 6, y: 4, w: 628, h: 168 }, at: 26 }, { b: { x: 6, y: 176, w: 628, h: 172 }, at: 44, dashed: true }],
    },
    { type: 'end', len: 96, lines: ['Stage. Clock. Log.', 'One clear request.'], sub: 'Only the communication around the freeze was mine to change.', tag: 'Wio · a clickable concept by Shareef Padar, not Wio’s product. No users behind it yet.' },
  ],
};

export const SANAD: FilmSpec = {
  id: 'Sanad',
  scenes: [
    { type: 'title', len: 72, tag: 'Sanad · verifying a business (KYB)', lines: ['Halfway through,', 'one document short.'], sub: ['Business verification that people start, then abandon.'] },
    {
      type: 'shot', len: 112, img: { src: 'work/sanad-overview.png', w: 1724, h: 2022 }, tag: 'Before the first field',
      lines: ['The whole path,', 'up front.'], sub: ['Every step, its time,', 'and the wait after.'],
      marks: [{ b: { x: 357, y: 739, w: 1010, h: 603 }, at: 22, n: '1' }, { b: { x: 1231, y: 739, w: 136, h: 603 }, at: 40, n: '2', dashed: true }, { b: { x: 357, y: 1392, w: 1010, h: 147 }, at: 58, n: '3' }],
    },
    {
      type: 'shot', len: 100, img: { src: 'work/sanad-why.png', w: 1724, h: 1896 }, tag: 'A sensitive request',
      lines: ['Why, right beside', 'what it asks.'], sub: ['The reason sits next to', 'the field that worries people.'],
      marks: [{ b: { x: 640, y: 1010, w: 1005, h: 123 }, at: 22, pulse: true }], push: { b: { x: 640, y: 1010, w: 1005, h: 123 }, at: 40, z: 1.6 },
    },
    {
      type: 'shot', len: 110, img: { src: 'work/sanad-documents.png', w: 1724, h: 1578 }, tag: 'A missing document',
      lines: ['Missing one?', 'Add it later.'], sub: ['A reminder by email, and', 'the path forward stays open.'],
      marks: [{ b: { x: 640, y: 623, w: 1005, h: 180 }, at: 22, n: '1' }, { b: { x: 1305, y: 1298, w: 340, h: 81 }, at: 48, n: '2', pulse: true }],
    },
    {
      type: 'shot', len: 110, img: { src: 'work/sanad-rejection.png', w: 1724, h: 1514 }, tag: 'A rejection',
      lines: ['Rejection, as', 'a small task.'], sub: ['The exact document, why,', 'and everything else saved.'],
      marks: [{ b: { x: 409, y: 867, w: 906, h: 130 }, at: 22, n: '1' }, { b: { x: 635, y: 758, w: 683, h: 42 }, at: 42, n: '2', dashed: true }],
    },
    { type: 'end', len: 96, lines: ['Fast and clear,', 'and still rigorous.'], sub: 'A six-screen KYB flow, built as a working React prototype.', tag: 'Sanad · a concept UAE business bank. Design intent, not results.' },
  ],
};

export const PROPERTY_FINDER: FilmSpec = {
  id: 'PropertyFinder',
  scenes: [
    { type: 'title', len: 72, tag: 'Property Finder · renting in Dubai', lines: ['The home was', 'already gone.'], sub: ['Is this listing still free today, at this price?'] },
    {
      type: 'shot', len: 118, img: { src: 'work/pf-search.png', w: 2560, h: 1600 }, tag: 'Search',
      lines: ['Freshness you', 'can see.'], sub: ['And filter for.'],
      marks: [{ b: { x: 786, y: 1037, w: 386, h: 46 }, at: 22, n: '1' }, { b: { x: 1119, y: 1531, w: 361, h: 43 }, at: 40, n: '2' }, { b: { x: 1234, y: 520, w: 302, h: 64 }, at: 60, n: '3', pulse: true }],
    },
    {
      type: 'shot', len: 104, img: { src: 'work/pf-listing.png', w: 2560, h: 1600 }, tag: 'A listing',
      lines: ['Listed, and last', 'confirmed.'], sub: ['Side by side, with the', 'licence beside the badges.'],
      push: { b: { x: 120, y: 1000, w: 1620, h: 600 }, at: 24, z: 1.55 }, marks: [{ b: { x: 200, y: 1421, w: 650, h: 179 }, at: 46, pulse: true }],
    },
    {
      type: 'shot', len: 104, img: { src: 'work/pf-agent.png', w: 2560, h: 1600 }, tag: 'For agents',
      lines: ['One weekly tap.'], sub: ['Confirm it, or a stale', 'paid ad pauses itself.'],
      marks: [{ b: { x: 223, y: 351, w: 263, h: 38 }, at: 20, n: '1' }, { b: { x: 223, y: 686, w: 225, h: 77 }, at: 36, n: '2', pulse: true }, { b: { x: 223, y: 1213, w: 911, h: 80 }, at: 54, n: '3' }],
    },
    {
      type: 'shot', len: 96, img: { src: 'work/pf-search.png', w: 2560, h: 1600 }, tag: 'Two languages',
      lines: ['One product,', 'in Arabic too.'], sub: ['Right to left, with', 'translated badges.'],
      wipe: { src: 'work/pf-arabic.png', w: 2560, h: 1600, at: 22 },
    },
    { type: 'end', len: 96, lines: ['What if staying true', 'were the cheap way?'], sub: 'For seekers and agents, in English and Arabic.', tag: 'Property Finder · an unsolicited concept. Not shipped, not tested with renters or agents.' },
  ],
};

export const PARTY_PLATFORM: FilmSpec = {
  id: 'PartyPlatform',
  scenes: [
    { type: 'title', len: 72, tag: 'The PartyPlatform · a UAE events marketplace', lines: ['AED 1,500,', 'paid on trust.'], sub: ['Vendors pay before the platform proves its leads are worth it.'] },
    {
      type: 'shot', len: 112, img: { src: 'work/pp-quote.png', w: 2560, h: 1800 }, tag: 'The host’s request',
      lines: ['Four facts first.'], sub: ['Date, guests, area, budget:', 'what a vendor prices against.'],
      push: { b: { x: 520, y: 560, w: 1520, h: 740 }, at: 14, z: 1.45 },
      marks: [{ b: { x: 520, y: 896, w: 1520, h: 300 }, at: 34, n: '1' }, { b: { x: 520, y: 1196, w: 1520, h: 84 }, at: 54, n: '2', dashed: true }],
    },
    {
      type: 'shot', len: 112, img: { src: 'work/pp-status.png', w: 2560, h: 2200 }, tag: 'Waiting on vendors',
      lines: ['Where every', 'request stands.'], sub: ['A nudge, quotes side by side,', 'a tracker per vendor.'],
      marks: [{ b: { x: 161, y: 594, w: 2238, h: 179 }, at: 20, n: '1' }, { b: { x: 161, y: 896, w: 2238, h: 768 }, at: 38, n: '2' }, { b: { x: 161, y: 1779, w: 2238, h: 256 }, at: 56, n: '3' }],
    },
    {
      type: 'shot', len: 112, img: { src: 'work/pp-vendor.png', w: 2560, h: 1800 }, tag: 'The vendor’s side',
      lines: ['What the', 'fee buys.'], sub: ['A qualified brief, and', 'a one-tap quote.'],
      marks: [{ b: { x: 799, y: 584, w: 1600, h: 568 }, at: 22, n: '1' }, { b: { x: 829, y: 1613, w: 477, h: 89 }, at: 44, n: '2', pulse: true }],
    },
    { type: 'end', len: 96, lines: ['Requests a vendor', 'can price.'], sub: 'Both sides of the lead funnel, as a clickable concept.', tag: 'The PartyPlatform · an unsolicited concept. Not shipped, not tested with hosts or vendors.' },
  ],
};

const PHONE = { w: 1170, h: 2532 };
export const ROUTE_PASS: FilmSpec = {
  id: 'RoutePass',
  scenes: [
    { type: 'title', len: 76, tag: 'Google Maps · Route Pass', lines: ['“I usually just take', 'the driver’s phone.”'], sub: ['A commuter in Dubai, on getting the right pin to a driver.'], size: 100 },
    {
      type: 'shot', len: 104, img: { src: 'work/routepass-plan.png', ...PHONE }, tag: 'The passenger', radius: 36,
      lines: ['The whole route,', 'by QR.'], sub: ['No phone numbers', 'exchanged.'],
      marks: [{ b: { x: 58, y: 336, w: 1068, h: 293 }, at: 20, n: '1' }, { b: { x: 64, y: 1711, w: 185, h: 234 }, at: 40, n: '2', pulse: true }],
    },
    {
      type: 'shot', len: 104, img: { src: 'work/routepass-qr.png', ...PHONE }, tag: 'The pass', radius: 36,
      lines: ['Private by', 'default.'], sub: ['Final stop hidden until', 'the driver is 500 m away.'],
      marks: [{ b: { x: 263, y: 629, w: 658, h: 658 }, at: 18, n: '1' }, { b: { x: 58, y: 1784, w: 1083, h: 366 }, at: 40, n: '2' }],
    },
    {
      type: 'shot', len: 96, img: { src: 'work/routepass-driver.png', ...PHONE }, tag: 'The driver', radius: 36,
      lines: ['Every stop,', 'in one scan.'], sub: ['No app install, no', 'passenger contact shared.'],
      marks: [{ b: { x: 175, y: 1111, w: 820, h: 337 }, at: 22, pulse: true }],
    },
    { type: 'end', len: 96, lines: ['The whole route,', 'nothing personal.'], sub: 'Designed after surveying 19 Dubai commuters.', tag: 'Route Pass · a concept. Google never shipped it, and it is untested with real drivers.' },
  ],
};

export const FREELAX: FilmSpec = {
  id: 'Freelax',
  scenes: [
    { type: 'title', len: 72, tag: 'Freelax · tax for UK sole traders', lines: ['860,000 people,', 'one date.'], sub: ['From April 2026, quarterly updates to HMRC through software.'] },
    {
      type: 'shot', len: 112, img: { src: 'work/freelax-dashboard.webp', w: 1456, h: 820 }, tag: 'The dashboard',
      lines: ['Three numbers,', 'in the order', 'people ask them.'],
      marks: [{ b: { x: 298, y: 121, w: 386, h: 185 }, at: 22, n: '1' }, { b: { x: 699, y: 121, w: 332, h: 185 }, at: 34, n: '2' }, { b: { x: 1044, y: 121, w: 387, h: 185 }, at: 46, n: '3' }],
      push: { b: { x: 290, y: 60, w: 1150, h: 300 }, at: 64, z: 1.2 },
    },
    {
      type: 'shot', len: 100, img: { src: 'work/freelax-tax.webp', w: 1456, h: 831 }, tag: 'Tax',
      lines: ['Four figures,', 'one next step.'], sub: ['What is owed, and what', 'to do about it.'],
      marks: [{ b: { x: 294, y: 124, w: 1130, h: 179 }, at: 20, n: '1' }, { b: { x: 294, y: 371, w: 1130, h: 63 }, at: 40, n: '2', pulse: true }],
    },
    {
      type: 'shot', len: 104, img: { src: 'work/freelax-copilot.webp', w: 1400, h: 847 }, tag: 'The tax copilot',
      lines: ['The AI suggests.', 'It never gives', 'a verdict.'],
      marks: [{ b: { x: 812, y: 92, w: 178, h: 21 }, at: 22, pulse: true }, { b: { x: 777, y: 126, w: 610, h: 700 }, at: 44, dashed: true }],
    },
    { type: 'end', len: 96, lines: ['Built for one person', 'doing the work', 'and the books.'], sub: 'Live in beta. MTD submission awaits HMRC recognition.', tag: 'Freelax · co-founded, and I designed the whole product.' },
  ],
};

export const FILMS: FilmSpec[] = [WIO, SANAD, PROPERTY_FINDER, PARTY_PLATFORM, ROUTE_PASS, FREELAX];
