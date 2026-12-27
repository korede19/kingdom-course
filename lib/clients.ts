/** Organisations and events David has performed for. Shared by Past Events, the home page and the speaker sheet. */
export const CLIENTS = [
  "Xerox",
  "Rolls-Royce",
  "Marriott Hotels",
  "Quixtar",
  "AT&T",
  "Coca-Cola",
  "Harley-Davidson",
  "LPGA",
  "Suzuki",
  "Disney",
  "ESPN",
  "Knott’s Berry Farm",
  "Anaheim Angels",
  "Long Beach Ice Dogs",
  "Orange County Performing Arts Center",
  "Orange County Philharmonic Society",
  "Rotary’s 100th Anniversary World Convention",
  "Lions Club Regional Convention",
  "California Bus Owners Association",
  "The Jonathan Club (Los Angeles Father-Daughter Event)",
  "Newport Nautical Museum Dedication",
  "Miss Wheelchair America",
  "FGBMFI 50th Anniversary World Convention",
];

export const HIGHLIGHTS = [
  "Bush Inauguration, 2005: The First Ladies Tea",
  "9/11 Pentagon Pray for America Event with Pat Robertson, 2003",
  "United States Senate & House Chapel Facilities, 2001–2011",
  "Congressional Prayer Conference for Pastors, 2001–2011",
  "Supreme Court steps: Judge Roy Moore’s Ten Commandments Monument tour",
  "California Veterans Day Celebration with Gov. Gray Davis",
  "National Anthem at Angels Baseball",
  "Television appearances: TBN, CBS, OC Local",
];

/** The same highlights set out like a tour poster. `home` marks the ones the home page shows. */
export const TOUR: { when: string; what: string; where: string; home?: true }[] = [
  { when: "2005", what: "The First Ladies Tea", where: "Bush Inauguration", home: true },
  { when: "2003", what: "Pray for America, 9/11 event", where: "The Pentagon, with Pat Robertson", home: true },
  { when: "2001–2011", what: "Senate & House chapels", where: "United States Congress", home: true },
  { when: "2001–2011", what: "Congressional Prayer Conference", where: "For pastors" },
  { when: "On tour", what: "Ten Commandments Monument tour", where: "Supreme Court steps, with Judge Roy Moore" },
  { when: "Live", what: "California Veterans Day", where: "With Gov. Gray Davis" },
  { when: "Live", what: "The National Anthem", where: "Angels Baseball", home: true },
  { when: "On air", what: "TBN, CBS, OC Local", where: "Television appearances" },
];
