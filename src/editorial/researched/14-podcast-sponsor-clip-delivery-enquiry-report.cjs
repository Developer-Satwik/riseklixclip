const {create,sec,link}=require('./helpers.cjs');
const core={
  "title": "Podcast Sponsor Reports: Delivery vs Enquiries",
  "dek": "Give an Indian podcast sponsor one report for verified placements and another for qualified enquiries, with deduplication and a worked budget.",
  "description": "Give an Indian podcast sponsor one report for verified placements and another for qualified enquiries, with deduplication and a worked budget.",
  "answer": "Report placements as delivery, audience data by each platform’s definition, and deduplicated buyer enquiries by source strength. Do not present one figure as proof of the others.",
  "intent": "Build a renewal report for a sponsor-backed clipping campaign",
  "section": "blog",
  "researchBatch": 5,
  "editorialMethod": "AI-assisted editorial research for Clip by RiseKlix. First-party guidance checked 7 December 2026. Example projects, costs and results are fictional and are not a rate card or a client case study."
};
const raw=[
  [
    "Give the buyer two answers, not one inflated total",
    "A useful sponsor report answers two separate questions: did the publisher deliver what the sponsor bought, and what audience response can the sponsor actually observe? An approved placement that went live on time can meet the first objective even if there are no attributable enquiries. A strong number in the sales system can inform the second without proving that each agreed placement was delivered. Put the two views side by side instead of trying to bridge them with a big impression total.\n\nFor a sponsor deciding whether to renew, this separation matters economically. A media buyer can choose to buy more placements because the show reached the right context, even when an enterprise sales cycle is too long to read quickly. A demand-generation lead with the same report might want to change the destination before expanding. Let the report support both decisions without pretending the data can resolve them immediately.\n\nStart before the first post. Put delivery, measurement, qualification and payment on separate lines in the brief. For each line identify a record, a named owner and a time when the number settles. If you need the sponsor to confirm qualified enquiries, define which sponsor team will have the information and what aggregate it can reasonably provide. Do not rely on trying to reconstruct consent or deal stages from a public post later.",
    [],
    [
      [
        "clipping-campaign-case-study-evidence-template",
        "campaign evidence template"
      ],
      [
        "utm-links-vs-coupon-codes-clipping-attribution",
        "link, code and self-report attribution"
      ]
    ]
  ],
  [
    "The delivery log is an auditable checklist",
    "Record the agreed clip ID, version, publication account, destination link and permitted publication window. After release add the live permalink, date, required disclosure where applicable, and status: delivered, replaced, delayed, withheld, or removed. Count a repost as another delivery only if the agreement said that separate placements mattered. If the same clip was cross-posted to two channels, you can count two placements, but do not count two creative concepts or assume two different audiences.\n\nSave metric names and their platform, not just their numbers. YouTube documents that Shorts views can count starts and replays while engaged views remain a separate count. That is not interchangeable with unique viewers or a metric on another platform. If a sponsor buys an agreed count for a contractual purpose, show the exact definition and window; if they want to infer buyer interest, state that the same count does not identify who saw it or how they acted.\n\nDocument the state of approved but unposted material. A late logo approval, an account change or a creative correction changes whether a placement can be counted. If a post moved from one account to another, keep the original and replacement rows; settle only the agreed treatment. This prevents a dashboard from silently treating two URLs as two paid deliverables when one is a replacement for the other.",
    [
      [
        "YouTube: Shorts views and engaged views",
        "https://support.google.com/youtube/answer/10059070"
      ]
    ],
    []
  ],
  [
    "Define an enquiry before the report runs",
    "A tagged session records a browser reaching a URL under a particular campaign convention. It does not record an individual who watched a clip, and a form submission does not automatically represent a genuine buyer. Google Analytics documents UTM tags as a way to identify referring campaigns, not proof of who was exposed. Campaign codes and answers to “how did you hear about us?” can supplement that evidence. Agree the hierarchy, window and deduplication first.\n\nUse a definition the sponsor can apply. For a fictional service sponsor, a qualified enquiry might mean a business in the agreed segment, a relevant service need, an interested buyer reachable through the submitted route, and one identifiable purchasing conversation. If multiple people at one business enquire about the same job, the sponsor may want one organisation-level opportunity. State the unit clearly. If the sponsor uses an account-level pipeline rule, do not compare your enquiry count to a call-volume goal as though both count people the same way.\n\nAvoid putting names, emails or telephone numbers in analytics links. Use a neutral clip or campaign ID, and have the sponsor keep names in its own approved lead system. The publisher can report delivered URLs without obtaining the buyer’s raw enquiry file. Request only the counted status and enough anonymous context to understand failures. A report that requires broad sharing of customer details just to count a campaign is asking the wrong people for too much.",
    [
      [
        "Google Analytics: campaign URL parameters",
        "https://support.google.com/analytics/answer/10917952?hl=en-uk"
      ],
      [
        "Google Analytics: avoid personally identifying information",
        "https://support.google.com/analytics/answer/6366371"
      ]
    ],
    []
  ],
  [
    "Worked example: reconcile eleven apparent signals",
    "Take a fictional Indian B2B podcast campaign with eight placements agreed and seven verified live by the deadline. One is held pending revised sponsor language. A matched observation period yields 51,000 starts across five Shorts; two Reels give another 18,000 platform-recorded plays. List them separately. An innocent-looking 69,000 total does not mean 69,000 distinct people and is not useful as the denominator for enterprise enquiry conversion.\n\nThe sponsor records six submissions from tagged paths, three people who use a campaign code, and two who mention the show to sales. Those are eleven signals, not automatically eleven opportunities. Suppose two people appear in both the tag and code records, and one already-tagged person also tells sales they heard the show. After merging known duplicates, there are eight unique candidate enquiries. Three match the agreed criteria. Of those three, two have a tagged path and one has a self-reported show source only. Do not silently give all three the same attribution strength.\n\nAt an illustrative ₹36,000 total cost, cost per uniquely qualified enquiry with any agreed campaign evidence is ₹12,000. For the two tag-observed qualified enquiries alone, it is ₹18,000. Both can be legitimate figures if labelled. Neither is cost per new customer, and neither proves those buyers would not have contacted the sponsor otherwise. Never assign the unposted placement a share of results just to spread cost evenly across the package.",
    [],
    []
  ],
  [
    "Put the gaps in the headline, not the appendix",
    "Show the sponsor three numbers at review: delivered placements under the agreement, verified audience response by platform and metric, and reconciled qualified enquiries by strength of evidence. Add one line for missing information: perhaps destination tagging worked on only three posts, or CRM review has not matured. You can say the early answer is incomplete without saying the campaign failed. Where a figure is genuinely unavailable, report “not measured,” not zero.\n\nIf a sponsor asks for leads per public play, ask which decision they hope it will support. A qualified-enquiry rate against deduplicated tagged sessions of the relevant destination is sometimes useful for diagnosing landing-page friction. A ratio over combined starts, replays and plays from different networks cannot repair poor identity or attribution data. It tends to bury the problem inside a number that looks comparable to last month but is not.\n\nResolve reporting dates explicitly. Social placements can keep drawing viewers after the contracted readout. Enterprise opportunities may take another month to qualify. Close the agreed media delivery window first, then mark commercial outcomes preliminary until the sponsor has had time to review. If campaign and sponsor systems close on different dates, show both. Do not add a late lead to an earlier locked report without identifying the revision.",
    [],
    []
  ],
  [
    "Make the renewal decision small and reversible",
    "When delivery is fine but audience evidence is weak, try one new context or route before buying a larger campaign. Where audience signal is strong and enquiries fail a qualification test, inspect which business type responded, how the CTA set expectations, and what the sponsor could handle. If too much evidence is missing, narrow the next campaign to accounts and destinations one person can verify end to end.\n\nSometimes the correct result is to buy sponsorship for association rather than for lead generation. If the sponsor would renew even without a tracked sale, agree clean obligations: placement quality, public availability, and whether the audience context is worth the fee. Conversely, if the financial decision depends on incremental revenue, a placement ledger or a tagged enquiry report cannot answer it alone. Consider a deliberately scoped comparison with similar audiences, timing and handling, and accept that small samples can still be inconclusive.\n\nA workable quote starts with one approved source and a simple answer to “what does the sponsor have to see to justify another batch?” Then identify the evidence the show can deliver and the aggregate outcome the sponsor will own. If neither party can collect a record needed to decide, change the scope before signing rather than overpromising an attractive dashboard.\n\nBefore handover, ask a colleague who did not run the campaign to explain the origin of one number. Pick one publisher row, one traffic row and one qualified-enquiry row. If the colleague can find the public post but cannot establish the metric’s date range, fix the receipt before renewing. If they can see a campaign-tag total but cannot explain how two records became one opportunity, ask the sponsor to record the rule next to the number. A report should be reproducible without redistributing private lead details. Give the sponsor a short issue log showing whether differences were due to late posts, missing tags, duplicate enquiries, or the agreed qualification rule. Revisit only the differences large enough to change the next spend decision, and do not turn a handful of imperfect source signals into a claim about all viewers.",
    [],
    []
  ]
];
const sections=raw.map(([heading,body,references,links])=>({...sec(heading,body),references,links:links.map(args=>link(...args))}));
module.exports={...create("podcast-sponsor-clip-delivery-enquiry-report",{...core,sections,faq:[["Can the show call tagged traffic sponsor leads?", "No. A tagged visit is traffic evidence. Use the sponsor’s distinct, agreed qualification rule to report leads or opportunities."], ["What if the sponsor cannot share contact records?", "Use aggregate, de-duplicated outcome counts with the matching method and limitations, not names or private records. State where attribution is unknown."]]}),createdDate:'2026-12-07',publishedDate:'2026-12-07',researchDate:'2026-12-07',modifiedDate:'2026-12-07',contentReviewedDate:'2026-12-07'};
