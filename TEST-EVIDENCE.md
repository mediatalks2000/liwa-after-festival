# Test evidence

## Automated tests, 14 December 2026

`node --test` (Node v20.20.2), synthetic inputs: 3 tests, 3 pass, 0 fail.

## Browser checks run by the development assistant, 14 December 2026

Arabic page at desktop width and a 375 px emulated phone: no sideways scrolling, no console errors, display-name preview and enquiry draft worked. Automated copying was blocked without a real tap, and the fallback (text selected with a message) appeared.

## Two enquiry drafts returned, 14 December 2026

After the live demo was published, the participant provided two downloaded Arabic enquiry drafts. Both are for the 500 g gift box (quantities 1 and 4), both say that nothing was sent and that it is not a purchase order, and both keep the demo producer name, so the name preview was not used in them. No written comments were received. Completion time, help given and each tester's role were not recorded.

## A date merchant's feedback, 14 December 2026

The participant passed on a draft and written comments from a date merchant (the business name is not reproduced here). Summary, translated from Arabic:

- The product and quantity are clear enough to reply with price and availability.
- For delivery, the message should also say the buyer's area and when they want it, so the merchant can give the delivery cost and say whether it can arrive in time.
- No help was needed. The first time, the new name was added to the demo name instead of replacing it, so the old name had to be deleted first.

## Changes made from the merchant's feedback, 14 December 2026

The name field now starts empty with the demo name as a hint, so typing cannot add to it. Two optional fields (area, wanted date) add delivery lines to the draft. `node --test`: 4 pass, 0 fail. Checked in a browser with synthetic data. **The merchant has not retried it yet.**

## Not yet done

- Timed, observed tests, and a retest after changes from the merchant feedback.
- Copy and download on a physical phone, offline use, screen reader.
