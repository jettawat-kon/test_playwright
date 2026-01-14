import { test, expect } from '@playwright/test';

test.describe('Todo List Automation', () => {
    
    test.beforeEach(async ({ page }) => {
        // เข้าสู่หน้าเว็บเป้าหมายตามโจทย์
        await page.goto('https://abhigyank.github.io/To-Do-List/');
    });

    test('เพิ่มรายการใหม่ใน To-Do ได้สำเร็จ', async ({ page }) => {
        const newTask = 'เรียนรู้ TypeScript กับ Playwright';

        // 1. ระบุตำแหน่งช่อง Input และพิมพ์ข้อความ
        await page.fill('#new-task', newTask);

        // 2. คลิกปุ่ม Add (ปุ่มที่มี class mdl-button--fab)
        await page.click('button.mdl-button--fab');

        // 3. ตรวจสอบว่าในรายการ "To-Do" (Incomplete) มีข้อความที่เราเพิ่งเพิ่มหรือไม่
        const todoList = page.locator('#incomplete-tasks');
        await expect(todoList).toContainText(newTask);
    });

    test('สามารถลบรายการออกจาก To-Do ได้', async ({ page }) => {
        // เพิ่มงานก่อนเพื่อเตรียมลบ
        await page.fill('#new-task', 'งานที่จะถูกลบ');
        await page.click('button.mdl-button--fab');

        // คลิกปุ่ม Delete ของรายการนั้น
        // หมายเหตุ: ในเว็บนี้ปุ่ม Delete จะอยู่ใน list item
        await page.click('button.delete:has-text("Delete")');

        // ตรวจสอบว่ารายการนั้นหายไปแล้ว
        const todoList = page.locator('#incomplete-tasks');
        await expect(todoList).not.toContainText('งานที่จะถูกลบ');
    });
});