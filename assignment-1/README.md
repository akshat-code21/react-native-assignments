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

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
 ├─ (tabs)             Home and Explore, native tabs
 │   ├─ Explore: collections.map → press → router.push('/category/[id]')
 │   └─ Home: categories.map → CategoryCard
 │        └─ press → router.push('/category/[id]')
 └─ category/[id]      pushed on top of the tabs, Back returns to Home
      ├─ useLocalSearchParams → id
      ├─ categories.find     → the selected category, or "Category not found"
      ├─ products.filter     → products whose categoryId equals id
      └─ FlatList            → ProductCard (2 columns), or the empty message
```

## Folder tree

```text
src/
  app/
    _layout.tsx            root Stack
    (tabs)/
      _layout.tsx          tab navigator
      index.tsx            Home
      explore.tsx          Explore
    category/
      [id].tsx             one screen for every category
  components/
    app-tabs.tsx           native tabs (iOS and Android)
    app-tabs.web.tsx       tab bar for the browser preview only
    CategoryCard.tsx
    ProductCard.tsx
  constants/
    theme.ts               colours
  data/
    categories.ts
    collections.ts         Explore cards, each linked to a category
    products.ts
  utils/
    showCartAlert.ts       the ADD placeholder alert
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string; // refers to Category.id
  name: string;
  price: number; // ₹ is added in the UI
  quantity: string; // pack size
  image: string;
};

type Collection = {
  id: string;
  categoryId: string; // refers to Category.id
  title: string;
  description: string;
  image: string;
};
```

Component props: `CategoryCard` takes `category: Category` and `onPress: (category: Category) => void`. `ProductCard` takes `product: Product` and `onAdd: (product: Product) => void`.

## Test scenarios

| # | Steps | Expected result |
|---|---|---|
| 1 | Open the app | Header, search and six categories are visible |
| 2 | Type `pen` | Clear button and "Searching for: pen" appear, categories are not filtered |
| 3 | Type only spaces | Clear button appears, no preview |
| 4 | Press ✕ | Input, preview and clear button are cleared |
| 5 | Switch Home / Explore, tap an Explore card | Tabs keep working, the card opens its category |
| 6 | Tap each category | Correct title, count and products, two per row |
| 7 | Press Back | Returns to Home |
| 8 | Tap ADD on any product | Alert names that product, no cart is created |
| 9 | Open Club Merch | "No products yet" (valid but empty category) |
| 10 | Open `/category/999` | "Category not found" (invalid ID), Back returns to Home |

To open an invalid ID on a phone while `npx expo start` is running, replace the address with the one shown in your terminal:

```bash
npx uri-scheme open "exp://192.168.1.10:8081/--/category/999" --android   # or --ios
```

In the browser preview, open `http://localhost:8081/category/999`. Alerts appear on iOS and Android only, because React Native Web does not implement `Alert`.

## Screenshots

Captured from the browser preview at phone size.

| Home | Search | Category |
|---|---|---|
| ![Home](docs/screenshots/a5-home.png) | ![Search](docs/screenshots/a5-search.png) | ![Products](docs/screenshots/a5-products.png) |

| Empty category | Invalid category | Explore |
|---|---|---|
| ![Empty](docs/screenshots/a5-empty.png) | ![Invalid](docs/screenshots/a5-invalid.png) | ![Explore](docs/screenshots/a5-explore.png) |

Screenshots of every milestone are in `docs/screenshots`. A1 to A4 show the earlier design.

## Change summary

### Assignment 1: CampusStore Home

- Home screen with app name, tagline and campus location. The header row uses `flexDirection: 'row'`.
- Search `TextInput` with a placeholder (uncontrolled in this milestone).
- `ScrollView` with the "Shop by Category" title and an introduction.
- `SafeAreaView`, `StyleSheet.create`, and all text inside `Text`.

### Assignment 2: Interactive Home and data-driven categories

- Search is a controlled input: `value` and `onChangeText` are bound to `searchQuery` state.
- The clear button appears only when the input is not empty. The "Searching for: ..." preview appears only when `trim()` is not empty. Nothing is filtered.
- `src/data/categories.ts` exports the `Category` type and five campus categories.
- `CategoryCard` is reusable: it takes a `category` and a typed `onPress` callback, and shows a placeholder if the image cannot load.
- Two-column grid built with `categories.map` and `flexWrap`. Tapping a card shows an alert with its name.

### Assignment 3: Category navigation

- Root `Stack` in `src/app/_layout.tsx`. The Home and Explore tabs moved into `src/app/(tabs)/`.
- One dynamic screen, `src/app/category/[id].tsx`, serves every category.
- The A2 alert is replaced by `router.push({ pathname: '/category/[id]', params: { id } })`.
- The screen finds its category by ID and sets the header title with `category?.name ?? 'Category'`.
- An unknown ID such as `/category/999` shows "Category not found". Back returns to Home.

### Assignment 4: Product data and reusable cards

- `src/data/products.ts` exports the `Product` type and 16 products across five categories. Every `categoryId` matches a real category.
- `ProductCard` takes a `product` and a typed `onAdd` callback. It shows the image, name (two lines at most), pack size, ₹ price and an ADD button.
- The category screen filters products by `categoryId` and renders them with `ScrollView` and `map`.
- ADD shows an alert naming that product. There is no cart state.

### Assignment 5: Complete browsing experience

- The product list is now a two-column `FlatList` with `keyExtractor`, `numColumns` and `columnWrapperStyle`.
- `ListHeaderComponent` shows the category name and product count.
- `ListEmptyComponent` handles a valid category with no products. Club Merch (ID 6) is empty on purpose to show it.
- An unknown ID still shows the separate "Category not found" view.
- README now covers navigation flow, folder tree, models, test scenarios and screenshots.
- Visual polish: white and neutral palette with one accent colour, line icons in place of emoji, a consistent photo set, and a new app icon.
- Home also shows an "Under ₹100" row made with `products.filter` and `ProductCard`. Explore shows photo cards that open a category.
