const {create,sec,link}=require('./helpers.cjs');
const item={
  "slug": "d2c-unit-price-multipack-clip-check-india",
  "title": "The D2C Clip Says ₹99. Is That the Pack Price?",
  "description": "Check the price a buyer actually pays against the pack quantity and unit price shown in an Indian D2C clip.",
  "dek": "Check the price a buyer actually pays against the pack quantity and unit price shown in an Indian D2C clip.",
  "answer": "A creator shows a three-pack and says ‘₹99’, with the word each visible only for the last half-second. The product page charges ₹297 for the pack and does not sell a single unit on that page. ₹99 can be the exact average per unit and still be the wrong answer to ‘how much do I pay to buy this?’ This guide addresses the price denominator. It is not about whether reward stock is reserved, whether a code stacks or whether three units ship in one parcel.",
  "intent": "The D2C Clip Says ₹99. Is That the Pack Price? for Indian campaign buyers",
  "sections": [
    [
      "A correct calculation can still be the wrong headline",
      [
        "A creator shows a three-pack and says ‘₹99’, with the word each visible only for the last half-second. The product page charges ₹297 for the pack and does not sell a single unit on that page. ₹99 can be the exact average per unit and still be the wrong answer to ‘how much do I pay to buy this?’ This guide addresses the price denominator. It is not about whether reward stock is reserved, whether a code stacks or whether three units ship in one parcel."
      ],
      [],
      []
    ],
    [
      "Keep four values separate",
      [
        "Log the required purchase total, number of retail pieces, net measure per piece and comparable price per unit of measure. A three-pack of 100 g jars is three units and 300 g; those are not interchangeable with three servings. Google Merchant Center distinguishes total offer price, merchant-created multipack count and unit pricing measure. Its multipack attribute is for identical items grouped by the merchant, not a declaration that every quantity printed on manufacturer packaging is a merchant multipack. Follow the appropriate documentation for the actual offer, and do not use a feed attribute as evidence that a voiceover makes an offer clear."
      ],
      [
        [
          "Google Merchant Center: Price",
          "https://support.google.com/merchants/answer/6324371"
        ],
        [
          "Google Merchant Center: Multipack",
          "https://support.google.com/merchants/answer/6324488?hl=en"
        ],
        [
          "Google Merchant Center: Unit pricing measure",
          "https://support.google.com/merchants/answer/6324455"
        ],
        [
          "CCPA advertising guidelines",
          "https://consumeraffairs.gov.in/public/upload/files/CCPA_Notification_1732707665.pdf#page=7"
        ]
      ],
      []
    ],
    [
      "Worked example: the cheapest per jar is not the cheapest by weight",
      [
        "In this fictional campaign, offer A is three 100 g jars for ₹297; offer B is two 150 g jars for ₹270. A is ₹99 per jar and ₹99 per 100 g. B is ₹135 per jar and ₹90 per 100 g. Both offers contain 300 g. B costs ₹27 less for the same net weight, despite a higher price per jar. If a clip shows a jar and says ‘lowest price’, the underlying proposition needs rewriting: the small jar has a lower per-jar figure, but that does not mean a cheaper basket or cheaper product by weight."
      ],
      [],
      []
    ],
    [
      "Check variants before borrowing price overlays",
      [
        "A checkout owner should click through the exact destination on a small device, choose the filmed variant and record which quantity was already selected. Some storefronts open on a default variant or push an option in a sticky buy button. A variant selector can make a lower price technically available while putting the filmed configuration at a different price. In the release record note whether delivery is additional and whether a supposedly common unit requires weighing contents rather than reading the net-quantity label. Avoid price comparisons where concentration, serving yield or package weight make the denominator misleading."
      ],
      [],
      []
    ],
    [
      "Separate a lower price from a better product deal",
      [
        "The by-weight comparison only sorts the amount of product offered per rupee. A concentrated refill may need less per use, while a different jar could have a dispenser that a buyer values. If the creative claims ‘cheaper per wash’, make the wash count its own substantiated assumption under ordinary use; do not backsolve it from net weight. Test buyers should be able to choose which denominator answers their question without needing to infer what is in the video’s description."
      ],
      [],
      []
    ],
    [
      "Inventory can change the comparison without changing a sticker",
      [
        "In the fictional example, suppose A stays at ₹297 and B becomes available only with ₹49 additional delivery for the buyer’s postcode. Assuming A has no extra delivery and both remain 300 g, B is ₹319 delivered or about ₹106.33 per 100 g, higher than A’s ₹99. This is not a recommendation to claim delivered prices nationwide. Instead show that the comparison is before delivery, both in the video and on the linked screen, or restrict claims to tested conditions. Do not add a nationwide shipping claim merely to keep the voiceover short."
      ],
      [],
      []
    ],
    [
      "Run a muted read and an audio-only read",
      [
        "Show the draft without audio and ask the reviewer to write what they would pay today and what would arrive. Then read out the voiceover without the overlay and ask the same questions. Fail either if the answer becomes ₹99 total for the three-pack. A clear opening in this example is ‘three 100 g jars for ₹297, before delivery’; the per-jar comparison can follow, not replace, that offer. Let the required purchase quantity travel with cutdowns and captions so the denominator does not disappear when the original 25-second edit becomes ten seconds."
      ],
      [],
      []
    ],
    [
      "Check the comparison with no creative team in the room",
      [
        "Hand the two real net-quantity labels and two destination snapshots to the person who approves orders and ask them to reproduce the arithmetic independently. A useful sign-off shows actual figures, units and currency rather than just ‘correct’. If the screenshot shows an already discounted figure, say whether the comparison uses the ordinary displayed price or a qualifying discounted price and make sure both offers are compared under the same conditions. Use honest rounding and avoid tiny implied differences: a fraction of a rupee after rounding is rarely a useful reason to buy another version of the ad."
      ],
      [],
      []
    ],
    [
      "Retest what gets copied out of context",
      [
        "A vertical video can be cropped automatically and a sponsored caption may be collapsed. Check whether the price and denominator survive in the safe area, with adequate time to read the mandatory purchase quantity. This is not a separate paid distribution strategy. It is a short acceptance test for the already-approved claim. Ask a reviewer to capture a screenshot at the exact price frame and write the implied offer in one sentence. If a cheaper base unit can be confused with buying the filmed pack, change the frame rather than adding more explanatory fine print."
      ],
      [],
      []
    ],
    [
      "Check the quantity a shopper actually receives",
      [
        "Build a two-column workbook: the first column is the unit the clip makes easiest to imagine, and the second is the unit a buyer can compare across the actual listings. Write the net quantity and pack count from each verified destination, then ask the person who signs off the claim to reproduce the denominator without hearing the script. If one member reads the price as per bag and another as per 100 g, the draft still needs a rewrite even if each can reproduce the arithmetic with their own assumption.",
        "Treat a mixed or sampler pack as a separate comparison question. Averaging its price over a total weight is arithmetic, but that may conceal material differences if the destination contains different products, proportions, refills or included items. Decide which benefit the clip can demonstrate without claiming a like-for-like saving. A walk-through of the pack contents is more defensible than a small price-workbook footnote rescuing an overbroad spoken line."
      ],
      [],
      []
    ],
    [
      "Decide what happens when the comparison stops being true",
      [
        "Set a review trigger for a changed baseline price, temporary stockout, pack redesign or updated quantity. Give both versions unique claim IDs and keep the arithmetic alongside the asset approval. When the lower-price option becomes unavailable, do not leave the original comparison standing simply because the campaign video is still receiving views. Check the live click path and the specifically advertised unit before deciding whether to correct or withdraw.",
        "Keep a product-only cut ready. If the price comparison needs frequent updates, reserve numerical claims for the surface your team can update reliably, and let the clip explain how to choose a quantity. That alternative does not claim the same saving. It gives interested shoppers a useful buying decision and reduces the number of previously approved exports that have to be recalled when one SKU changes."
      ],
      [],
      []
    ],
    [
      "Define the fix before sending more traffic",
      [
        "If the advertised option is no longer available, pause the affected versions and have a truthful product-only edit ready. Do not silently swap the link to a single jar as a way of preserving the lower number while the clip still depicts three. A practical campaign brief names the filmed SKU, the public purchase total and the person who can check the destination after price changes. Bring those three and one approved clip to the buyer conversation; the first useful result is a correct offer across every surface, not a headline with the smallest number."
      ],
      [],
      [
        [
          "d2c-starter-kit-vs-multipack-clip-destination-india",
          "Choosing a single item, starter kit or multipack"
        ],
        [
          "influencer-sponsored-content-clipping-india",
          "Clipping sponsored influencer content in India"
        ]
      ]
    ]
  ],
  "faq": [
    [
      "Are the numbers campaign results?",
      "No. The worked figures are fictional and are only there to demonstrate the decision."
    ]
  ]
};
const sections=item.sections.map(([h,p,references,links])=>({...sec(h,p.join('\n\n')),references,links:links.map(([s,t])=>link(s,t))}));
module.exports={...create(item.slug,{...item,sections,section:'blog',researchBatch:14,editorialMethod:'AI-assisted editorial research for Clip by RiseKlix. Primary sources checked 17 December 2026. Examples are fictional.'}),createdDate:'2026-12-17',publishedDate:'2026-12-19',researchDate:'2026-12-17',modifiedDate:'2026-12-17',contentReviewedDate:'2026-12-17'};
