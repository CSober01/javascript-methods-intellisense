# JavaScript Methods IntelliSense

**Type-aware JavaScript and TypeScript method suggestions with an extensive bilingual snippet collection.**

## Features

**Get method suggestions based on the value's detected type.**

- **Suggestions appear after typing a dot (`.`), such as `items.` or `name.`.**
- **Includes common methods for arrays, strings, numbers, dates, promises, and DOM objects.**
- **Type filtering can be enabled or disabled in the extension settings.**
- **A text-based Status Bar indicator shows whether the extension is active.**
- **Click the Status Bar item to open the control menu.**
- **Method IntelliSense and Code Snippets can be enabled or disabled independently.**
- **Settings are saved globally and persist after restarting VS Code.**

## Snippets

**Includes 112 snippets: 67 entries from the original user-provided collection and 45 entries derived from xabikos JavaScript (ES6) code snippets.**

- **The original 67-entry collection is retained.**
- **The xabikos ES6 snippets are included alongside the original collection.**
- **The `clg` prefix inserts the standard `console.log()` snippet.**
- **The `clgs` prefix wraps the currently selected text with `console.log()`.**
- **Snippet descriptions display English first and Thai underneath.**
- **Method snippets insert complete call structures without Tab Stops.**
- **Method descriptions include practical usage examples.**
- **Rest parameters such as `...num` are inferred as Arrays for method suggestions.**

## Supported Languages

**The extension provides IntelliSense and snippets for the following language modes.**

| Language Mode | File Extensions |
| :--- | :--- |
| JavaScript | `.js` |
| JavaScript React | `.jsx` |
| TypeScript | `.ts` |
| TypeScript React | `.tsx` |

## Usage

**Install the VSIX or install the extension in VS Code, then open a supported JavaScript or TypeScript file.**

1. **Type a variable followed by a dot to see method suggestions.**
2. **Type a snippet prefix and select the suggested snippet.**
3. **For `clgs`, select the expression first, then type `clgs`.**
4. **Click `JS IntelliSense: ON` in the Status Bar to manage the extension.**

## Method Completion Examples

Selecting `.filter` after `users.` inserts:

```javascript
.filter((item) => condition)
```

Its completion documentation shows:

```javascript
const adults = users.filter((user) => user.age >= 18);
```

The same pattern applies to `.map`, `.reduce`, and other supported methods.

## Practical Snippet Examples

**Array methods**

```javascript
const numbers = [10, 20, 30, 40];

const doubled = numbers.map((item) => item * 2);
const selected = numbers.filter((item) => item >= 20);
const total = numbers.reduce((acc, cur) => acc + cur, 0);
const reversed = [...numbers].reverse();
```

**Loops and functions**

```javascript
for (const item of numbers) {
  console.log(item);
}

const getTotal = (items) => items.reduce((acc, cur) => acc + cur, 0);
```

**DOM and events**

```javascript
const button = document.querySelector("button");

button?.addEventListener("click", (event) => {
  event.preventDefault();
  console.log("Button clicked");
});
```

**Console snippets**

- `clg` inserts `console.log(value);`.
- `clgs` wraps the selected expression, for example `user.name`, as `console.log(user.name);`.

## Status Bar Controls

**The Status Bar displays `JS IntelliSense: ON` or `JS IntelliSense: OFF`. Click it to open the control menu.**

| Control | Description |
| :--- | :--- |
| Method IntelliSense | Enable or disable all method suggestions together |
| Code Snippets | Enable or disable snippets independently |
| Type Filtering | Enable or disable filtering by inferred types |
| Enable All | Turn on Method IntelliSense and Code Snippets |
| Disable All | Turn off Method IntelliSense and Code Snippets |
| Open Settings | Open the extension settings |

**Method categories are controlled together; individual categories such as Array or String cannot be toggled separately.**

**The selected settings are saved globally and remain in effect after VS Code restarts.**

## Settings

| Setting | Default | Description |
| :--- | :--- | :--- |
| `jsMethodsIntelliSense.enableMethodIntelliSense` | `true` | Enable or disable method suggestions |
| `jsMethodsIntelliSense.enableSnippets` | `true` | Enable or disable snippets |
| `jsMethodsIntelliSense.enableTypeFiltering` | `true` | Filter method suggestions using inferred receiver types |

## Known Limitations

**Type detection uses lightweight same-file heuristics; it is not a full TypeScript language-service type checker.**

- **Imported types, complex generics, union types, and cross-file inference may not be recognized correctly.**
- **Suggestions depend on the type information the extension can infer from the current code.**

## Attribution and License

**The additional ES6 snippets are derived from [JavaScript (ES6) code snippets](https://github.com/xabikos/vscode-javascript) by Charalampos Karypidis (xabikos), distributed under the MIT License.**

**The original copyright and license notice is included in `THIRD_PARTY_NOTICES.md`.**

## Build from Source

**Install the development dependencies and compile the extension.**

```bash
npm install
npm run compile
```

**To debug the extension, open the project folder in VS Code and press `F5` to launch the Extension Development Host.**

---

# JavaScript Methods IntelliSense

**ส่วนเสริมสำหรับแนะนำเมธอด JavaScript และ TypeScript ตามชนิดข้อมูล พร้อมชุด Snippets จำนวนมากที่มีคำอธิบายสองภาษา**

## คุณสมบัติ

**แสดงคำแนะนำเมธอดตามชนิดข้อมูลที่ตรวจจับได้**

- **แสดงรายการคำแนะนำเมื่อพิมพ์จุด (`.`) ต่อท้ายตัวแปร เช่น `items.` หรือ `name.`**
- **รองรับเมธอดที่ใช้บ่อยของ Array, String, Number, Date, Promise และ DOM**
- **สามารถเปิดหรือปิดการกรองเมธอดตามชนิดข้อมูลได้ในการตั้งค่าของส่วนเสริม**
- **มีข้อความแสดงสถานะบน Status Bar เพื่อบอกว่าส่วนเสริมกำลังทำงานอยู่หรือไม่**
- **คลิกข้อความบน Status Bar เพื่อเปิดเมนูควบคุม**
- **สามารถเปิดหรือปิด Method IntelliSense และ Code Snippets แยกจากกันได้**
- **บันทึกการตั้งค่าไว้และคงสถานะเดิมหลังเปิด VS Code ใหม่**

## Snippets

**รวม Snippets ทั้งหมด 112 รายการ แบ่งเป็นชุดต้นฉบับจากผู้ใช้ 67 รายการ และชุดที่นำมาจาก JavaScript (ES6) code snippets ของ xabikos จำนวน 45 รายการ**

- **คง Snippets จากไฟล์ต้นฉบับทั้ง 67 รายการ**
- **เพิ่ม Snippets จาก xabikos เพื่อใช้งานร่วมกับชุดต้นฉบับ**
- **Prefix `clg` ใช้แทรกคำสั่ง `console.log()` แบบมาตรฐาน**
- **Prefix `clgs` ใช้ครอบข้อความที่เลือกอยู่ด้วย `console.log()`**
- **คำอธิบายของ Snippet แสดงภาษาอังกฤษไว้ด้านบน และภาษาไทยไว้ด้านล่าง**
- **Method Snippets เติมโครงสร้างคำสั่งโดยไม่ใช้ Tab Stops**
- **คำอธิบาย Method มีตัวอย่างการใช้งานจริง**
- **ตรวจจับ Rest Parameter เช่น `...num` ว่าเป็น Array เพื่อแสดงคำแนะนำเมธอดได้**

## ภาษาที่รองรับ

**ส่วนเสริมให้บริการ IntelliSense และ Snippets ในโหมดภาษาต่อไปนี้**

| โหมดภาษา | นามสกุลไฟล์ |
| :--- | :--- |
| JavaScript | `.js` |
| JavaScript React | `.jsx` |
| TypeScript | `.ts` |
| TypeScript React | `.tsx` |

## วิธีใช้งาน

**ติดตั้งไฟล์ VSIX หรือติดตั้งส่วนเสริมใน VS Code จากนั้นเปิดไฟล์ JavaScript หรือ TypeScript ที่รองรับ**

1. **พิมพ์ชื่อตัวแปรตามด้วยจุด เพื่อดูคำแนะนำเมธอด**
2. **พิมพ์ Prefix ของ Snippet แล้วเลือกรายการที่ต้องการ**
3. **สำหรับ `clgs` ให้เลือกคลุมข้อความหรือ Expression ที่ต้องการก่อน แล้วจึงพิมพ์ `clgs`**
4. **คลิก `JS IntelliSense: ON` บน Status Bar เพื่อจัดการการทำงานของส่วนเสริม**

## ตัวอย่าง Method IntelliSense

เมื่อเลือก `.filter` หลัง `users.` จะเติมโครงสร้าง:

```javascript
.filter((item) => condition)
```

ส่วนคำอธิบายจะแสดงตัวอย่าง:

```javascript
const adults = users.filter((user) => user.age >= 18);
```

ใช้แนวทางเดียวกันกับ `.map`, `.reduce` และ Methods อื่น ๆ ที่รองรับ

## ตัวอย่างการใช้งาน Snippets

**Array Methods**

```javascript
const numbers = [10, 20, 30, 40];

const doubled = numbers.map((item) => item * 2);
const selected = numbers.filter((item) => item >= 20);
const total = numbers.reduce((acc, cur) => acc + cur, 0);
const reversed = [...numbers].reverse();
```

**LOOP และ Function**

```javascript
for (const item of numbers) {
  console.log(item);
}

const getTotal = (items) => items.reduce((acc, cur) => acc + cur, 0);
```

**DOM และ EVENT**

```javascript
const button = document.querySelector("button");

button?.addEventListener("click", (event) => {
  event.preventDefault();
  console.log("Button clicked");
});
```

**CONSOLE**

- `clg` ใช้แทรก `console.log(value);`
- `clgs` ใช้ครอบ Expression ที่เลือก เช่น `user.name` ให้เป็น `console.log(user.name);`

## เมนูควบคุมบน Status Bar

**Status Bar จะแสดงข้อความ `JS IntelliSense: ON` หรือ `JS IntelliSense: OFF` คลิกข้อความดังกล่าวเพื่อเปิดเมนูควบคุม**

| การควบคุม | รายละเอียด |
| :--- | :--- |
| Method IntelliSense | เปิดหรือปิดคำแนะนำเมธอดทุกหมวดหมู่พร้อมกัน |
| Code Snippets | เปิดหรือปิด Snippets แยกจากคำแนะนำเมธอด |
| Type Filtering | เปิดหรือปิดการกรองตามชนิดข้อมูลที่อนุมานได้ |
| Enable All | เปิด Method IntelliSense และ Code Snippets |
| Disable All | ปิด Method IntelliSense และ Code Snippets |
| Open Settings | เปิดหน้าตั้งค่าของส่วนเสริม |

**หมวดหมู่เมธอดจะถูกควบคุมพร้อมกัน ไม่สามารถเปิดหรือปิด Array, String หรือหมวดหมู่อื่นแยกกันได้**

**การตั้งค่าจะถูกบันทึกไว้ในระดับผู้ใช้ และคงอยู่หลังจากปิดแล้วเปิด VS Code ใหม่**

## การตั้งค่า

| การตั้งค่า | ค่าเริ่มต้น | รายละเอียด |
| :--- | :--- | :--- |
| `jsMethodsIntelliSense.enableMethodIntelliSense` | `true` | เปิดหรือปิดคำแนะนำเมธอด |
| `jsMethodsIntelliSense.enableSnippets` | `true` | เปิดหรือปิด Snippets |
| `jsMethodsIntelliSense.enableTypeFiltering` | `true` | กรองคำแนะนำเมธอดตามชนิดข้อมูลที่อนุมานได้ |

## ข้อจำกัดที่ทราบ

**การตรวจจับชนิดข้อมูลใช้การวิเคราะห์รูปแบบโค้ดภายในไฟล์เดียว ไม่ใช่ระบบตรวจสอบชนิดข้อมูลเต็มรูปแบบของ TypeScript Language Service**

- **อาจตรวจจับ Imported Types, Generics ที่ซับซ้อน, Union Types และชนิดข้อมูลที่อ้างอิงข้ามไฟล์ได้ไม่ถูกต้องหรือไม่ครบถ้วน**
- **รายการคำแนะนำขึ้นอยู่กับข้อมูลชนิดตัวแปรที่ส่วนเสริมสามารถอนุมานจากโค้ดปัจจุบันได้**

## ที่มาและสัญญาอนุญาต

**Snippets เสริมของ ES6 นำมาดัดแปลงจาก [JavaScript (ES6) code snippets](https://github.com/xabikos/vscode-javascript) โดย Charalampos Karypidis (xabikos) ซึ่งเผยแพร่ภายใต้สัญญาอนุญาต MIT License**

**ไฟล์ `THIRD_PARTY_NOTICES.md` ได้เก็บประกาศลิขสิทธิ์และข้อความสัญญาอนุญาตต้นฉบับไว้แล้ว**

## การ Build จาก Source Code

**ติดตั้ง Dependencies สำหรับการพัฒนาและ Compile ส่วนเสริมด้วยคำสั่งต่อไปนี้**

```bash
npm install
npm run compile
```

**หากต้องการทดสอบแบบ Debug ให้เปิดโฟลเดอร์โปรเจกต์ใน VS Code แล้วกด `F5` เพื่อเปิด Extension Development Host**
#   j a v a s c r i p t - m e t h o d s - i n t e l l i s e n s e  
 