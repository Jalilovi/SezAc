// Cross-product destinations: IPS owns formal exam preparation.
const ips = 'https://ips.sezarlabs.com/#/practice';
export const ipsDestinations = Object.freeze({
  home: ips,
  quizzes: `${ips}/naec/quizzes`,
  exams: `${ips}/naec/exams`,
  simulation: `${ips}/naec/simulation`
});

// Same Google provider identity; each site keeps its own origin session.
export const ipsAccountDestination = 'https://ips.sezarlabs.com/IormughanloPS/#/account';
