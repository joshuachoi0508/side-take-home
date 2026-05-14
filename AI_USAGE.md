# Which AI tool did you use?
I used GitHub Copilot and Cursor

# What did you use it for?
- Generating `ListingsMap.jsx`
- Generating helper functions in `Listing.jsx`
- Connecting favorites to local storage
- Google Maps: markers, map resize, and reporting viewport bounds for the list
- Tests (I chose which cases to cover; AI drafted the tests)

# Suggestions accepted as-is vs. modified
- Cursor suggested inlining the Google Maps API key in source; I moved it into `.env` files instead.
- I added the `MapSlotPlaceholder` in `ListingsMap.jsx` so the component is more DRY.
- I iterated on `getListPriceString` and `getAddressString` in `Listing.jsx` to simplify them.
- Fixed heart styling.

# What could've been improved
Because of the time constraint, I relied on AI more than I hoped. With more time, I would have used AI a little less for the Google Maps API so I could familiarize myself with it better. I also would have reviewed AI-generated code more thoroughly.
