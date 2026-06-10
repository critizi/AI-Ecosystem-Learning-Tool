import type { EcosystemNode } from "../../src/schema/node";

export const talenEnergy: EcosystemNode = {
  id: "talen-energy",
  name: "Talen Energy",
  layer: 8,
  type: "company",
  oneLiner:
    "The company that invented the nuclear-to-data-center trade: a 17-year, $18B PPA supplying AWS up to 1,920 MW from Susquehanna.",

  function:
    "Talen is an independent power producer whose defining asset is the 2.5 GW Susquehanna nuclear plant in Pennsylvania. It pioneered selling nuclear output directly to a hyperscaler with the original AWS co-location deal, since restructured into a grid-connected PPA. The rest of the fleet is gas, expanded through the Freedom and Guernsey acquisitions.",

  serves: ["aws", "data-centers"],
  suppliedBy: ["nuclear-fuel-cycle"],

  keyPlayers: [
    {
      name: "Talen Energy",
      ticker: "TLN",
      role: "IPP anchored by Susquehanna nuclear; first-mover in hyperscaler nuclear deals",
      position: "AWS PPA worth up to $1.4B annual revenue at full contract quantity",
    },
    {
      name: "Constellation Energy",
      ticker: "CEG",
      role: "Scale competitor in nuclear PPAs",
    },
    {
      name: "Vistra",
      ticker: "VST",
      role: "Competitor with similar nuclear-plus-gas strategy",
    },
  ],

  chokepointMoat:
    "One asset, maximally monetized: Susquehanna's carbon-free, firm output is contracted to AWS for 17 years at terms worth up to $18B total and $1.4B annually at full quantity. The moat is the same scarcity argument as the segment (operating nuclear cannot be replicated), concentrated in a single site. Talen's first-mover deal also shaped the regulatory landscape: the FERC fight over its original behind-the-meter structure set the rules everyone else now navigates.",

  economics:
    "The AWS ramp transforms the earnings mix: deliveries scale from 840 to 1,200 MW by 2029 toward 1,680 to 1,920 MW by 2032, taking long-term contracted gross margin to 35% with a stated target of 50% via incremental 1 GW contracts. Near-term earnings growth comes from the Freedom and Guernsey gas integrations and higher spark spreads. Smaller and less diversified than CEG or VST, which cuts both ways: more torque per contract, more single-asset risk.",

  risks:
    "Single-asset concentration: an extended Susquehanna outage is a franchise event, not a setback. The AWS ramp depends on Amazon's own data center development pace, with delivery ranges (not fixed quantities) through 2032. Merchant gas exposure remains until more capacity is contracted. Regulatory rules on large-load interconnection are still settling and could affect deal economics.",

  currentDynamics:
    "The restructured AWS deal (grid-connected, front-of-the-meter) takes effect with the spring 2026 refueling outage reconfiguration. The contract supplies up to 1,920 MW of Susquehanna's 2.5 GW to Amazon's Pennsylvania data centers over 17 years. Talen's Q1 2026 call emphasized adjusted EBITDA and free cash flow growth from the gas acquisitions and the path to 50% contracted margin.",

  howToTrack: [
    "Talen quarterly results and contracted-margin disclosure",
    "AWS delivery ramp milestones (840-1,200 MW by 2029 checkpoints)",
    "FERC large-load interconnection rulemaking",
    "Incremental 1 GW contract announcements (the stated growth lever)",
  ],

  learnMore: [
    { label: "Talen Energy investor relations", url: "https://ir.talenenergy.com/" },
    {
      label: "POWER Magazine: the $18B Talen-Amazon nuclear PPA structure",
      url: "https://www.powermag.com/talen-amazon-launch-18b-nuclear-ppa-a-grid-connected-ipp-model-for-the-data-center-era/",
    },
  ],

  relationships: [
    { to: "aws", kind: "partners", note: "17-year, $18B PPA, up to 1,920 MW from Susquehanna" },
    { to: "data-centers", kind: "supplies" },
    { to: "constellation-energy", kind: "competes" },
    { to: "vistra", kind: "competes" },
  ],

  sources: [
    {
      label: "POWER Magazine: Talen-Amazon $18B nuclear PPA (deal structure and ramp)",
      url: "https://www.powermag.com/talen-amazon-launch-18b-nuclear-ppa-a-grid-connected-ipp-model-for-the-data-center-era/",
    },
    {
      label: "Utility Dive: Talen to sell AWS 1.9 GW from Susquehanna",
      url: "https://www.utilitydive.com/news/talen-amazon-aws-susquehanna-nuclear-data-centert/750440/",
    },
    {
      label: "Yahoo Finance: Talen Q1 2026 earnings call summary",
      url: "https://finance.yahoo.com/sectors/energy/articles/talen-energy-corporation-q1-2026-002132473.html",
    },
  ],
  asOf: "2026-06-09",
};
