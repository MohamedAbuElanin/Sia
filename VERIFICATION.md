# VERIFICATION PLAN

## Automated Tests

None at this stage.

## Manual Verification

1.  **Build Check**

    - Run `npm run build` in your terminal.
    - Expected Result: The build completes successfully without any TypeScript errors.

2.  **Dev Server**

    - Run `npm run dev`.
    - Open [http://localhost:3000](http://localhost:3000).
    - Expected Result: The homepage loads without errors.

3.  **Layout Check**

    - Open the browser's Developer Tools (F12).
    - Inspect the `<html>` tag.
    - Expected Result: You should see `<html lang="ar" dir="rtl">`.

4.  **Theme Check**

    - Add the following code to `src/app/page.tsx` temporarily:
      ```tsx
      <div className="bg-gold text-royal-blue p-10 font-bold text-2xl text-center">
        SIA Theme Test
      </div>
      ```
    - Expected Result: You should see a box with Gold background and Royal Blue text.

5.  **Firebase Check**
    - Check the browser console.
    - Expected Result: You should see a log message from `AuthContext` (either "User is authenticated..." or "User is logged out") indicating `onAuthStateChanged` is valid.
