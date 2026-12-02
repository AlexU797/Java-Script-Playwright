import { test, expect } from '@playwright/test';
test('Order', async ({ page }) => {
    await page.goto('https://news.ycombinator.com/');
    const number = await page.locator("//span[@class='rank']").allTextContents();
    const numbers = [];
    for (let i = 0; i < number.length; i++) {
        numbers.push(Number(number[i].trim()));
        if (i > 0) {
            const sorted = numbers[i] >= numbers[i - 1];
            expect(sorted).toBeTruthy();
        }
        console.log(numbers);
    }
})