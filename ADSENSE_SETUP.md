# TrueHue: AdSense setup checklist

The site currently contains placeholder publisher and ad-unit IDs. These do not serve valid ads, and an AdSense application, approval and earnings are not guaranteed by this repository.

1. Publish the site and confirm `https://geelskoene.github.io/true-hue/sitemap.xml` lists the correct URLs. Submit it in Google Search Console and check the status later.
2. In Google AdSense, add the site according to the account's instructions and complete the ownership verification and site review. Check in AdSense whether this GitHub Pages address is eligible; a custom domain may be necessary.
3. Once you have the actual publisher ID, replace `ca-pub-XXXXXXXXXXXXXXXX` throughout the HTML with the ID supplied by AdSense. For manual ad units, replace each `data-ad-slot="XXXXXXXXXX"` with the appropriate ad-unit ID. Follow the current AdSense instructions for creating and placing ad units; do not invent IDs.
4. Configure the consent solution required by Google and applicable law before serving ads, including Google's certified CMP requirements where applicable. The current site does not implement a consent-management flow. Review the privacy policy against the actual configuration.
5. Follow AdSense's ads.txt instructions. The file must be served at the root of the relevant hostname, not merely under `/true-hue/`. The repository's `/true-hue/ads.txt` placeholder cannot by itself provide `https://geelskoene.github.io/ads.txt`. If ads.txt is required, arrange root-level hosting for the exact declaration from AdSense, or use a suitable custom domain. Check the account's ads.txt status.
6. Complete the account's payment and identity/tax steps as requested by Google. Monitor site approval, ad serving and policy notifications in AdSense. Never click your own ads or encourage visitors to click them.

Do not publish passwords, security codes or other secrets in this repository. Publisher IDs and ad-unit IDs are not passwords, but use only the values from the actual account.
