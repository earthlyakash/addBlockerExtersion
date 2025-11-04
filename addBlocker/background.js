chrome.runtime.onInstalled.addListener(() => {
  const adDomains = [
    "*://*.doubleclick.net/*",
    "*://*.googlesyndication.com/*",
    "*://*.googleadservices.com/*",
    "*://*.adsafeprotected.com/*",
    "*://*.advertising.com/*",
    "*://*.adnxs.com/*",
    "*://*.taboola.com/*",
    "*://*.outbrain.com/*",
    "*://*.moatads.com/*",
    "*://*.yieldmo.com/*",
    "*://*.criteo.com/*",
    "*://*.revcontent.com/*",
    // YouTube-specific ad URLs
    "*://*.youtube.com/api/stats/ads*",
    "*://*.youtube.com/pagead/*",
    "*://*.youtube.com/get_video_info*adformat*",
    "*://*.youtube.com/ptracking*",
    "*://*.youtube.com/youtubei/*ad*"
  ];

  const rules = adDomains.map((domain, i) => ({
    id: i + 1,
    priority: 1,
    action: { type: "block" },
    condition: {
      urlFilter: domain,
      resourceTypes: [
        "script",
        "image",
        "xmlhttprequest",
        "sub_frame",
        "media"
      ]
    }
  }));

  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: rules.map(r => r.id),
    addRules: rules
  });

  console.log("Ad Blocker rules installed (YouTube supported).");
});
