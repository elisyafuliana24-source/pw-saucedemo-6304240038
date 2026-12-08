import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

for (const user of users) {
  test.describe(`Skenario belanja: ${user}`, () => {
    test.beforeEach(async ({ loginPage, inventoryPage }) => {
      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await expect(inventoryPage.title).toHaveText('Products');
    });

    test('urutkan harga dari termurah', async ({ inventoryPage }) => {
      // BUG problem_user: pilihan pengurutan tidak berpengaruh,
      // daftar produk tetap pada urutan awal.
      test.fail(user === 'problem_user', 'Bug: pengurutan harga tidak berfungsi');

      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);
    });

    test('isi form checkout sampai Overview', async ({
      page, inventoryPage, cartPage, checkoutPage,
    }) => {
      // BUG problem_user: isian Last Name masuk ke kolom First Name,
      // sehingga checkout tertahan dengan "Last Name is required".
      test.fail(user === 'problem_user', 'Bug: kolom Last Name tidak bisa diisi');

      await inventoryPage.sortBy('lohi');
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation({
        firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
      });
      await expect(page).toHaveURL(/checkout-step-two\.html/);
      await expect(inventoryPage.title).toHaveText('Checkout: Overview');
    });
  });
}