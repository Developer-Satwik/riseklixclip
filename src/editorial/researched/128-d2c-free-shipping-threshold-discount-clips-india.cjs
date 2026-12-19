const {create,sec,link}=require('./helpers.cjs');
const item={
  "slug": "d2c-free-shipping-threshold-discount-clips-india",
  "title": "Free Shipping After a Creator Code? Test the Cart First",
  "description": "Check whether an Indian D2C free-shipping claim survives the creator code, cart threshold and delivery destination before approving clips.",
  "dek": "Check whether an Indian D2C free-shipping claim survives the creator code, cart threshold and delivery destination before approving clips.",
  "answer": "A creator says, ‘Use our code and get free shipping above ₹999.’ The cart starts at ₹1,050, the code drops merchandise to ₹900, and the store adds ₹90 shipping. The code worked. The free-shipping promise did not. Before buying distribution, test which subtotal the checkout uses and what happens with the actual delivery address. This decision is narrower than auditing the entire checkout total: it is about whether an order qualifies for a specific shipping benefit after a creator discount changes the basket.",
  "intent": "Free Shipping After a Creator Code? Test the Cart First for Indian D2C campaign buyers",
  "sections": [
["Test the route the buyer actually takes",["Open the published destination on a phone using an approved preview link. Compare three entries: the product page opened directly, the campaign link opened in a platform browser, and the same link in a normal browser. Check whether a code automatically applies, lands on the correct variant, or depends on a previous visit that created a cart cookie. If the campaign URL adds a product by itself, verify that this is the expected product and quantity. A correct checkout in the merchant dashboard does not remove a broken entry route on the buyer's device.","Give the reviewer a cold session and a returning session. In a returning session a previously held promotional code might conflict with the creator code. In a cold session the basket may be untouched and the shipping message could be different. Write down which outcome is deliberate. A marketing attribution parameter should help identify a visit; it should not silently change the shipping threshold or make the shopper manually repeat a step the clip says has already happened. Keep exports tagged by actual offer version, not by creator name alone.","Once live, put support and finance on the same small ledger. Support adds the reason customers cite, such as ‘code applied but free rate missing.’ Finance attaches a charge type, not the buyer's address. Marketing adds the exact export version that actually stated the promise. One visible complaint is a signal to reproduce the route, not an estimate of how frequent the issue is. A spreadsheet with the control-cart results and two clear outcomes is more useful than changing copy whenever anyone sends a screenshot without the subtotal or shipping choice visible."]],
    [
      "The offer can break after the discount works",
      [
        "A creator says, ‘Use our code and get free shipping above ₹999.’ The cart starts at ₹1,050, the code drops merchandise to ₹900, and the store adds ₹90 shipping. The code worked. The free-shipping promise did not. Before buying distribution, test which subtotal the checkout uses and what happens with the actual delivery address. This decision is narrower than auditing the entire checkout total: it is about whether an order qualifies for a specific shipping benefit after a creator discount changes the basket."
      ]
    ],
    [
      "Write the shipping promise as a testable rule",
      [
        "Write five fields beside the export: actual product combinations, minimum eligible subtotal, whether that threshold is checked before or after the discount, eligible destinations, and the shipping method that receives the benefit. Add who owns each field. A campaign lead can control the caption, but only someone with access to checkout configuration can attest that the rule actually holds.",
        "‘Free shipping on orders over ₹999’ is not the same as ‘free standard shipping on eligible carts of ₹999 or more after discounts.’ Exactly ₹999 qualifies under the latter, not necessarily under the former. This distinction is good material for a banner and test case, not a reason to bury dense exceptions in small text. Use the language the checkout actually implements. If the offer depends on an address or a mix of product categories, avoid a blanket promise while the visitor has neither selected products nor provided an eligible destination."
      ],
      [
        [
          "Shopify Help Center: Free shipping discounts",
          "https://help.shopify.com/en/manual/discounts/discount-types/free-shipping"
        ]
      ]
    ],
    [
      "Use five carts, not one screenshot",
      [
        "Test just below the threshold, exactly at it, and just above it. At least one must cross the threshold in the opposite direction only after coding: qualifying before applying the code, not qualifying afterwards. Run those boundary carts at an eligible postcode and, if your business has exclusions, run the same qualifying basket at an excluded postcode. If the checkout offers standard and express delivery, document each separately. Finally, pair the promoted product with an item from a separate fulfillment profile if such a cross-sell is presented in the same flow.",
        "Collect the final choices displayed before payment, not just the banner or shipping estimator. Record currency, applied discount, discounted subtotal, address category, profile, method and charge. Mask addresses or use approved test addresses; avoid order placement or using customer records to recreate your example. Save the non-qualifying case beside the approved case so a future editor can distinguish ‘working as configured’ from ‘offer copy no longer matches.’"
      ],
      [
        [
          "Shopify Help Center: Combined shipping rates",
          "https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles/combined-shipping-rates"
        ]
      ]
    ],
    [
      "Worked example: the code saves ₹150 but adds a fee",
      [
        "Suppose a fictional cookware business sells a ₹1,050 bundle. Its code subtracts ₹150. Its standard delivery is ₹90 unless the discounted eligible merchandise subtotal is ₹999 or higher. In the qualifying geography the uncoded buyer pays ₹1,050 and gets standard shipping at no charge. The coded buyer pays ₹900 plus ₹90, or ₹990. The shopper still pays ₹60 less than without the code; that is not the same as saving ₹150 on the final total and receiving free shipping.",
        "A second fictional cart starts at ₹1,150. After the same code it is ₹1,000, so eligible standard shipping is free. A third starts at ₹1,149 and becomes ₹999. If the written rule is at least ₹999, that cart also qualifies; if the platform actually applies a strict greater-than threshold, it does not. The business cannot infer the exact-boundary answer from the ₹1,150 cart. It needs to test it before approving a numerical headline.",
        "A fourth test code applies only to the featured bundle and the shopper adds a bulky accessory. A new fulfillment profile adds a separate ₹140 charge in the test checkout. At this point the team should not assert that crossing the threshold covers every product combination. It can change the advertised offer to a verified standard-shipping benefit for the featured bundle, or use a version explaining the bundle without a shipping promise. These are fictional mechanics to show the decision, not a reading of your platform's exact setup."
      ]
    ],
    [
      "Separate headline value from contribution",
      [
        "A campaign can make shoppers happier while generating less contribution than its dashboard suggests. In the fictional first cart, assume product cost ₹560, payment and handling ₹50, and actual delivery cost ₹110. With the code and ₹90 customer shipping charge, contribution before marketing is ₹990 minus ₹560, ₹50 and ₹110, or ₹270. If the brand waives that delivery charge to make the spoken promise true, the comparable contribution is ₹180. That ₹90 difference is meaningful even when orders rise.",
        "At ₹45 of distribution cost per tracked qualifying order, the free-shipping version leaves ₹135 before returns and overhead. Do not compare this estimate with an uncoded mix that has different basket sizes or delivery zones. Report the portion of eligible sessions exposed to the promotional offer, the proportion completing a qualifying checkout, and retained paid orders where your reporting permits it. A volume gain that only moves people into a costly shipping profile is not an automatic reason to expand the campaign."
      ]
    ],
    [
      "Ship a message you can correct",
      [
        "Approve one short offer sentence rather than asking every publisher to interpret terms independently. Store a copy of the spoken line, graphic text and caption together. The instruction should name which copies can be edited after posting, which must be withdrawn and what neutral cut is ready if checkout terms change. A reply under one clip does not update viewers of the versions posted elsewhere. Compare the shipping line on the landing page with the actual checkout view, especially after the end or start of a sale.",
        "The CCPA's dark-pattern guidelines address hidden or belated price elements. Necessary delivery fees are not automatically prohibited; the practical question is whether the offer invites buyers to expect the opposite of what appears later. The 2025 CCPA self-audit advisory also gives teams a reason to document checkout checks rather than treating the creative review as the end of the process. Neither source tells you how your platform calculated the last test basket. Keep the receipt and rule side by side."
      ],
      [
        [
          "CCPA: Guidelines for Prevention and Regulation of Dark Patterns, 2023",
          "https://consumeraffairs.nic.in/sites/default/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns%2C%202023.pdf"
        ],
        [
          "PIB: CCPA self-audit advisory, June 2025",
          "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2134765&lang=2&reg=3"
        ]
      ]
    ],
    [
      "Set a release gate and one rollback trigger",
      [
        "Release when the approving owner can reproduce the eligible and ineligible baskets from the public landing route and the speaker's sentence can be understood without reading a tiny overlay. Hold when an advertised combination gives two different outcomes for equivalent shoppers, or when the team cannot say which condition changed. A failed postcode does not need to stop a tightly bounded eligible offer, but the eligibility must be clear wherever that offer is presented.",
        "Assign a named owner to rerun the same two control carts when price rules, shipping profiles or eligible postcodes change. If one previously passing control fails, pause the claim-bearing exports first and keep the product-led cut available. Leave order processing alone; the campaign owner should not make ad hoc exceptions in fulfillment just to preserve a video line. Bring one approved product clip, the written shipping rule and an example of a passing and a failing cart to the campaign conversation. That is enough to choose between an offer-led and a product-led pilot without promising buyer behavior the checkout cannot reproduce."
      ],
      [],
      [
        [
          "d2c-price-led-clip-checkout-total-india",
          "Check the overall checkout total"
        ],
        [
          "d2c-creator-code-automatic-sale-combination-clip-india",
          "Test creator code combinations"
        ]
      ]
    ],
["Test the route the buyer actually takes",["When the qualifying choice is free only at a slower delivery speed, have the editor say ‘standard’ and not ‘delivery’ on its own. Check how the options appear in the public flow before and after a customer changes their postcode. Do not infer that the free option remained selectable just because the old basket did not refresh; verify the final choices while leaving the entire purchase unsubmitted. If you cannot reproduce the selection reliably, drop the shipping line rather than offer shoppers a path that depends on an undocumented sequence of actions."]]
  ],
  "faq": [
    [
      "Does this require changing our shipping setup?",
      "No. If the current rules are intentional, use a claim that matches them or publish the product-led edit without a shipping claim."
    ]
  ]
};
const sections=item.sections.map(([h,p,references=[],links=[]])=>({...sec(h,p.join('\n\n')),references,links:links.map(([s,t])=>link(s,t))}));
module.exports={...create(item.slug,{...item,sections,section:'blog',researchBatch:15,editorialMethod:'AI-assisted editorial research for Clip by RiseKlix. Primary sources checked 18 December 2026. Examples are fictional.'}),createdDate:'2026-12-18',publishedDate:'2026-12-19',researchDate:'2026-12-18',modifiedDate:'2026-12-18',contentReviewedDate:'2026-12-18'};
