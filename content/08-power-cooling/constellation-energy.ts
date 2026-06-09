import type { EcosystemNode } from "../../src/schema/node";

export const constellationEnergy: EcosystemNode = {
  id: "constellation-energy",
  name: "Constellation Energy",
  layer: 8,
  type: "company",
  oneLiner:
    "The largest US power producer after the Calpine acquisition, and the clearest pure play on selling firm carbon-free power to hyperscale data centers.",

  function:
    "Constellation generates and sells electricity. It operates the largest US nuclear fleet, and since closing the Calpine acquisition in January 2026 it also owns a major natural gas and geothermal fleet. Its strategic role in the AI chain is supplying firm, 24/7 power under long-term contracts to data center operators, either through grid-delivered PPAs or by hosting data centers at its own plant sites.",

  serves: ["microsoft", "data-centers"],
  suppliedBy: ["nuclear-fuel-cycle"],

  keyPlayers: [
    {
      name: "Constellation Energy",
      ticker: "CEG",
      role: "Largest US nuclear operator; combined nuclear, gas, and geothermal fleet post-Calpine",
      position:
        "Largest US power producer after adding roughly 23 GW from Calpine in January 2026 (approximate)",
    },
    {
      name: "Vistra",
      ticker: "VST",
      role: "Competing merchant generator with nuclear and gas; pursuing similar data center PPAs",
      position: "Second-largest competitive generator before the Calpine deal closed (approximate)",
    },
    {
      name: "Talen Energy",
      ticker: "TLN",
      role: "Nuclear merchant generator; pioneered data center colocation with the AWS Susquehanna deal",
    },
  ],

  chokepointMoat:
    "Firm carbon-free capacity that is already connected to the grid is the scarce input for AI buildout. New nuclear takes a decade plus; gas turbines have multiyear backlogs; interconnection queues stretch years. Constellation's moat is owning operating plants with existing grid connections that cannot be replicated on any relevant timeline. The Microsoft Crane deal demonstrated the resulting pricing power: a 20-year PPA strong enough to justify restarting a retired 835 MW reactor.",

  economics:
    "Q1 2026 adjusted operating EPS was $2.74, with full-year 2026 guidance affirmed at $11 to $12 per share. Revenue roughly doubled year over year on the Calpine consolidation. The model is shifting from merchant power price exposure toward long-term contracted revenue with hyperscalers, which deserves a higher multiple because it removes commodity volatility. Nuclear plants carry high fixed costs and low marginal costs, so contracted price uplifts fall through to earnings. The Crane restart is partially financed by a $1B DOE loan guarantee (November 2025), keeping balance sheet impact modest.",

  risks:
    "Merchant exposure remains on the uncontracted portion of the fleet, so power and gas prices still move earnings. Regulatory risk is live: FERC rules on data center colocation and cost allocation are unsettled, and PJM has said some transmission upgrades for Crane could take until 2031. Political backlash over data-center-driven consumer price increases is building in PJM states. Calpine integration adds execution risk and more gas price exposure. Nuclear carries low-probability, high-severity operational risk.",

  currentDynamics:
    "Calpine closed on January 7, 2026 at a $16.4B net purchase price, making Constellation the largest US power producer. The Crane Clean Energy Center (the former Three Mile Island Unit 1) is targeted for 2027 service, ahead of its original 2028 schedule, with Constellation asking FERC to expedite interconnection and expecting a response around June or July 2026. Q1 2026 nuclear output was 40 million MWh at a 92.3% capacity factor. The company has over 1,100 MW of data center agreements under contract at the Thad Hill and Freestone sites in Texas.",

  howToTrack: [
    "CEG quarterly earnings calls and the adjusted operating EPS guidance bridge",
    "SEC filings (8-K, 10-Q) for new PPA announcements and Calpine integration detail",
    "FERC dockets on data center colocation and large-load interconnection rules",
    "PJM interconnection queue and capacity auction results",
    "DOE Loan Programs Office announcements for nuclear restart financing",
  ],

  learnMore: [
    {
      label: "Constellation investor relations",
      url: "https://investors.constellationenergy.com/",
    },
    { label: "DOE: Crane Restart loan program page", url: "https://www.energy.gov/edf/crane-restart" },
    {
      label: "World Nuclear News: Crane 2027 restart and interconnection",
      url: "https://www.world-nuclear-news.org/articles/constellation-seeks-regulators-help-for-2027-plant-restart",
    },
  ],

  relationships: [
    {
      to: "microsoft",
      kind: "partners",
      note: "20-year PPA for the full 835 MW output of the Crane Clean Energy Center",
    },
    { to: "data-centers", kind: "supplies", note: "Grid PPAs plus colocation at Calpine sites in Texas" },
    { to: "vistra", kind: "competes" },
    { to: "talen-energy", kind: "competes" },
  ],

  sources: [
    {
      label: "The Globe and Mail: Constellation finalizes Calpine acquisition (Jan 2026)",
      url: "https://www.theglobeandmail.com/investing/markets/stocks/CEG/pressreleases/411681/constellation-energy-finalizes-calpine-acquisition-expands-clean-power/",
    },
    {
      label: "TIKR: Constellation Q1 2026 earnings, revenue doubles on Calpine (May 2026)",
      url: "https://www.tikr.com/blog/constellation-energy-q1-2026-earnings-revenue-doubles-on-calpine-eps-guidance-affirmed",
    },
    {
      label: "Yahoo Finance: CEG Q1 2026 earnings call highlights (May 2026)",
      url: "https://finance.yahoo.com/markets/stocks/articles/constellation-energy-corp-ceg-q1-070437474.html",
    },
    {
      label: "Constellation: $1B DOE backing for Crane restart (Nov 2025)",
      url: "https://www.constellationenergy.com/news/2025/11/us-government-backs-constellations-plan-to-launch-crane-clean-energy-center-adding-835-mws-of-new-baseload-power-to-the-grid.html",
    },
    {
      label: "World Nuclear News: Constellation seeks FERC help for 2027 restart",
      url: "https://www.world-nuclear-news.org/articles/constellation-seeks-regulators-help-for-2027-plant-restart",
    },
  ],
  asOf: "2026-06-09",
};
