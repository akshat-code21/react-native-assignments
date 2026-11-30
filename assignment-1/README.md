# CampusStore

A mobile campus-essentials browsing app built with Expo, React Native, TypeScript and Expo Router.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `i` / `a` for a simulator or emulator.

```bash
npm run typecheck
npm run lint
```

## Change summary

### Assignment 1: CampusStore Home

- Home screen with app name, tagline and campus location. The header row uses `flexDirection: 'row'`.
- Search `TextInput` with a placeholder (uncontrolled in this milestone).
- `ScrollView` with the "Shop by Category" title and an introduction.
- `SafeAreaView`, `StyleSheet.create`, and all text inside `Text`.
- White and neutral design with one accent colour, line icons and a custom app icon.

### Assignment 2: Interactive Home and data-driven categories

- Search is a controlled input: `value` and `onChangeText` are bound to `searchQuery` state.
- The clear button appears only when the input is not empty. The "Searching for: ..." preview appears only when `trim()` is not empty. Nothing is filtered.
- `src/data/categories.ts` exports the `Category` type and five campus categories.
- `CategoryCard` is reusable: it takes a `category` and a typed `onPress` callback, and shows a placeholder if the image cannot load.
- Two-column grid built with `categories.map` and `flexWrap`. Tapping a card shows an alert with its name.
- Explore shows photo cards built with `collections.map`.

### Assignment 3: Category navigation

- Root `Stack` in `src/app/_layout.tsx`. The Home and Explore tabs moved into `src/app/(tabs)/`.
- One dynamic screen, `src/app/category/[id].tsx`, serves every category.
- The A2 alert is replaced by `router.push({ pathname: '/category/[id]', params: { id } })`.
- The screen finds its category by ID and sets the header title with `category?.name ?? 'Category'`.
- An unknown ID such as `/category/999` shows "Category not found". Back returns to Home.
- Explore cards open their category with the same dynamic route.

### Assignment 4: Product data and reusable cards

- `src/data/products.ts` exports the `Product` type and 16 products across five categories. Every `categoryId` matches a real category.
- `ProductCard` takes a `product` and a typed `onAdd` callback. It shows the image, name (two lines at most), pack size, ₹ price and an ADD button.
- The category screen filters products by `categoryId` and renders them with `ScrollView` and `map`.
- ADD shows an alert naming that product. There is no cart state.
