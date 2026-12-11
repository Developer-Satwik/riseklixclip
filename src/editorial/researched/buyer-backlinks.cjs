module.exports={
 'creator-content-library-guide-india':[['home-interiors-video-clips-showroom-enquiries-india','a showroom enquiry pilot using approved project footage']],
 'real-estate-walkthrough-clipping-india':[['home-interiors-video-clips-showroom-enquiries-india','a pilot for interior design enquiries rather than property sales']],
 'creator-owned-vs-participant-accounts-clipping':[['agency-client-clip-approval-pilot-india','run a one-client approval pilot before distributing through other accounts']],
 "clipping-campaigns-for-indian-podcasters":[["sponsored-podcast-pilot-vs-season-india", "price one episode before committing to a season"], ["podcast-sponsor-clip-delivery-enquiry-report", "separate sponsor delivery from enquiries in the report"]],
 "clipping-campaigns-events-summits-webinars":[["event-speaker-clip-clearance-pilot-india", "check speaker clearance before commissioning the edit"]],
 "clipping-campaigns-d2c-brands-creator-content":[["d2c-ugc-independent-republishing-rights-india", "check whether independent accounts can reuse your UGC"], ["d2c-product-clip-volume-stock-availability", "match clip volume to products you can actually supply"], ["d2c-creator-account-audience-fit-test-india", "choose a publishing account on audience fit"]],
 "regional-language-clipping-india":[["regional-language-clips-city-expansion-budget-india", "test whether a second city merits localisation spend"]],
 "home-interiors-video-clips-showroom-enquiries-india":[["customer-testimonial-clips-proof-without-private-details-india", "keep customer proof while protecting private details"], ["local-service-clip-campaign-missed-calls-capacity-india", "check whether missed calls are holding back enquiries"]]
};

const dec8={
  'home-interiors-video-clips-showroom-enquiries-india':[
    ['interiors-branch-footage-readiness-audit-india','check which branch has enough cleared footage'],
    ['interiors-clip-pilot-branch-territory-budget-india','decide whether showroom branches should share the budget'],
    ['interiors-before-after-video-buyer-accessibility-test-india','test whether a walkthrough makes sense without sound']
  ],
  'agency-client-clip-approval-pilot-india':[
    ['independent-clip-correction-window-agency-india','test correction speed after an independent account publishes']
  ],
  'sponsored-podcast-pilot-vs-season-india':[
    ['sponsored-shorts-fixed-slot-or-distribution-retest-india','choose a fixed sponsor slot or a distribution retest'],
    ['live-show-sponsor-clip-editorial-boundaries-india','agree who controls the editorial cut and sponsored use']
  ],
  'clipping-campaigns-d2c-brands-creator-content':[
    ['d2c-clip-coupon-orders-after-returns-india','reconcile coupon orders after returns'],
    ['d2c-product-pack-change-clip-claims-india','verify product clips after a pack change']
  ]
};
for(const [slug,links] of Object.entries(dec8)) module.exports[slug]=[...(module.exports[slug]||[]),...links];
