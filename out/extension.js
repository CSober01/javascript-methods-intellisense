"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const methods = {
    Array: [
        { name: "map", detail: "Transform each array item\nแปลงข้อมูลแต่ละรายการใน Array\nแปลงข้อมูลแต่ละรายการใน Array\nExample: const names = users.map((user) => user.name);", insert: "map((item) => expression)" },
        { name: "filter", detail: "Keep items matching a condition\nกรองรายการใน Array ตามเงื่อนไข\nกรองรายการใน Array ตามเงื่อนไข\nExample: const adults = users.filter((user) => user.age >= 18);", insert: "filter((item) => condition)" },
        { name: "reduce", detail: "Reduce array to one value\nรวมค่าใน Array ให้เป็นค่าเดียว\nรวมค่าใน Array ให้เป็นค่าเดียว\nExample: const total = prices.reduce((acc, cur) => acc + cur, 0);", insert: "reduce((acc, cur) => acc + cur, 0)" },
        { name: "find", detail: "Find first matching item\nค้นหารายการแรกที่ตรงตามเงื่อนไข\nค้นหารายการแรกที่ตรงตามเงื่อนไข\nExample: const adult = users.find((user) => user.age >= 18);", insert: "find((item) => condition)" },
        { name: "findIndex", detail: "Find index of first matching item\nค้นหาตำแหน่งของรายการแรกที่ตรงตามเงื่อนไข\nค้นหาตำแหน่งของรายการแรกที่ตรงตามเงื่อนไข\nExample: const index = users.findIndex((user) => user.id === 1);", insert: "findIndex((item) => condition)" },
        { name: "some", detail: "Check whether at least one item matches\nตรวจสอบว่ามีอย่างน้อยหนึ่งรายการตรงตามเงื่อนไขหรือไม่\nตรวจสอบว่ามีอย่างน้อยหนึ่งรายการตรงตามเงื่อนไขหรือไม่\nExample: const hasAdult = users.some((user) => user.age >= 18);", insert: "some((item) => condition)" },
        { name: "every", detail: "Check whether all items match\nตรวจสอบว่าทุกรายการตรงตามเงื่อนไขหรือไม่\nตรวจสอบว่าทุกรายการตรงตามเงื่อนไขหรือไม่\nExample: const allAdults = users.every((user) => user.age >= 18);", insert: "every((item) => condition)" },
        { name: "sort", detail: "Sort numbers ascending\nเรียงลำดับรายการใน Array\nเรียงลำดับตัวเลขจากน้อยไปมาก\nExample: const sorted = numbers.sort((a, b) => a - b);", insert: "sort((a, b) => a - b)" },
        { name: "reverse", detail: "Reverse array order\nกลับลำดับรายการใน Array\nกลับลำดับรายการใน Array", insert: "reverse()" },
        { name: "slice", detail: "Copy a portion of an array\nดึงบางส่วนของ Array\nคัดลอกบางส่วนของ Array", insert: "slice(start, end)" },
        { name: "splice", detail: "Add or remove array items\nเพิ่มหรือลบรายการใน Array\nเพิ่มหรือลบรายการใน Array", insert: "splice(start, deleteCount)" },
        { name: "includes", detail: "Check whether array contains a value\nตรวจสอบว่ามีค่าที่ระบุอยู่หรือไม่\nตรวจสอบว่า Array มีค่าที่ระบุหรือไม่", insert: "includes(value)" },
        { name: "indexOf", detail: "Find first matching index\nค้นหาตำแหน่งของค่าที่ระบุ\nค้นหาตำแหน่งแรกของค่าที่ระบุ", insert: "indexOf(value)" },
        { name: "lastIndexOf", detail: "Find last matching index\nค้นหาตำแหน่งสุดท้ายของค่าที่ระบุ\nค้นหาตำแหน่งสุดท้ายของค่าที่ระบุ", insert: "lastIndexOf(value)" },
        { name: "join", detail: "Join array items into a string\nรวมรายการใน Array เป็น String\nรวมรายการใน Array เป็น String", insert: "join(separator)" },
        { name: "concat", detail: "Combine arrays or values\nรวม Array เข้าด้วยกัน\nรวม Array หรือค่าอื่นเข้าด้วยกัน", insert: "concat(items)" },
        { name: "flat", detail: "Flatten nested arrays\nคลี่ Array ที่ซ้อนกัน\nคลี่ Array ที่ซ้อนกัน", insert: "flat(depth)" },
        { name: "flatMap", detail: "Map then flatten one level\nแปลงรายการและคลี่ Array หนึ่งระดับ\nแปลงรายการและคลี่ Array หนึ่งระดับ\nExample: const names = users.flatMap((user) => user.names);", insert: "flatMap((item) => result)" },
        { name: "push", detail: "Append item(s)\nเพิ่มรายการต่อท้าย Array\nเพิ่มรายการต่อท้าย Array", insert: "push(value)" },
        { name: "pop", detail: "Remove final item\nลบรายการสุดท้ายของ Array\nลบรายการสุดท้ายของ Array", insert: "pop()" },
        { name: "shift", detail: "Remove first item\nลบรายการแรกของ Array\nลบรายการแรกของ Array", insert: "shift()" },
        { name: "unshift", detail: "Prepend item(s)\nเพิ่มรายการไว้ด้านหน้า Array\nเพิ่มรายการไว้ด้านหน้า Array", insert: "unshift(value)" },
        { name: "at", detail: "Read item by index; -1 means last item\nเข้าถึงรายการตามตำแหน่ง\nอ่านรายการตามตำแหน่ง", insert: "at(-1)" }
    ],
    String: [
        { name: "split", detail: "Split string into an array\nแบ่ง String ออกเป็น Array\nแบ่ง String ออกเป็น Array\nExample: const words = text.split(\" \");", insert: "split(\"separator\")" },
        { name: "includes", detail: "Check whether string contains text\nตรวจสอบว่า Array มีค่าที่ระบุหรือไม่", insert: "includes(searchString)" },
        { name: "startsWith", detail: "Check string prefix\nตรวจสอบว่า String ขึ้นต้นด้วยข้อความที่กำหนดหรือไม่", insert: "startsWith(searchString)" },
        { name: "endsWith", detail: "Check string suffix\nตรวจสอบว่า String ลงท้ายด้วยข้อความที่กำหนดหรือไม่", insert: "endsWith(searchString)" },
        { name: "indexOf", detail: "Find substring position\nค้นหาตำแหน่งแรกของค่าที่ระบุ", insert: "indexOf(searchString)" },
        { name: "slice", detail: "Extract part of a string\nคัดลอกบางส่วนของ Array", insert: "slice(start, end)" },
        { name: "substring", detail: "Extract part of a string\nดึงข้อความบางส่วนจาก String", insert: "substring(start, end)" },
        { name: "replace", detail: "Replace first matching text\nแทนที่ข้อความที่ตรงกันรายการแรก", insert: "replace(searchValue, replaceValue)" },
        { name: "replaceAll", detail: "Replace all matching text\nแทนที่ข้อความที่ตรงกันทั้งหมด", insert: "replaceAll(searchValue, replaceValue)" },
        { name: "trim", detail: "Remove whitespace at both ends\nลบช่องว่างหัวท้าย String", insert: "trim()" },
        { name: "trimStart", detail: "Remove leading whitespace\nลบช่องว่างด้านหน้า String", insert: "trimStart()" },
        { name: "trimEnd", detail: "Remove trailing whitespace\nลบช่องว่างด้านท้าย String", insert: "trimEnd()" },
        { name: "toLowerCase", detail: "Convert to lowercase\nแปลง String เป็นตัวพิมพ์เล็ก", insert: "toLowerCase()" },
        { name: "toUpperCase", detail: "Convert to uppercase\nแปลง String เป็นตัวพิมพ์ใหญ่", insert: "toUpperCase()" },
        { name: "charAt", detail: "Get character at index\nรับอักขระตามตำแหน่ง", insert: "charAt(index)" },
        { name: "at", detail: "Get character by index\nอ่านรายการตามตำแหน่ง", insert: "at(-1)" }
    ],
    Number: [
        { name: "toFixed", detail: "Format number with fixed decimal places\nจัดรูปแบบตัวเลขให้มีจำนวนตำแหน่งทศนิยมคงที่", insert: "toFixed(digits)" },
        { name: "toString", detail: "Convert number to string\nแปลงตัวเลขเป็น String", insert: "toString()" },
        { name: "toPrecision", detail: "Format to a specified precision\nจัดรูปแบบตัวเลขตามจำนวนหลักที่กำหนด", insert: "toPrecision(precision)" },
        { name: "toLocaleString", detail: "Format number for a locale\nจัดรูปแบบตัวเลขตาม Locale", insert: "toLocaleString()" },
        { name: "valueOf", detail: "Return primitive numeric value\nรับค่าพื้นฐานของตัวเลข", insert: "valueOf()" }
    ],
    Date: [
        { name: "toISOString", detail: "Convert date to ISO string\nแปลงวันที่เป็น ISO String\nแปลงวันที่เป็น ISO String", insert: "toISOString()" },
        { name: "toLocaleDateString", detail: "Format date for a locale\nจัดรูปแบบวันที่ตาม Locale", insert: "toLocaleDateString()" },
        { name: "toLocaleTimeString", detail: "Format time for a locale\nจัดรูปแบบเวลาตาม Locale", insert: "toLocaleTimeString()" },
        { name: "getTime", detail: "Get timestamp in milliseconds\nรับ Timestamp หน่วยมิลลิวินาที", insert: "getTime()" },
        { name: "getFullYear", detail: "Get four-digit year\nรับปีแบบตัวเลขสี่หลัก", insert: "getFullYear()" },
        { name: "getMonth", detail: "Get month (0–11)\nรับเดือนตั้งแต่ 0 ถึง 11", insert: "getMonth()" },
        { name: "getDate", detail: "Get day of month\nรับวันที่ของเดือน", insert: "getDate()" }
    ],
    Promise: [
        { name: "then", detail: "Handle fulfilled promise value\nจัดการค่าที่ Promise ส่งกลับเมื่อสำเร็จ\nจัดการค่าที่ Promise ส่งกลับเมื่อสำเร็จ\nExample: fetchData().then((result) => { console.log(result); });", insert: "then((result) => {\n\t\n})" },
        { name: "catch", detail: "Handle rejected promise\nจัดการข้อผิดพลาดของ Promise\nจัดการข้อผิดพลาดของ Promise\nExample: fetchData().catch((error) => { console.error(error); });", insert: "catch((error) => {\n\t\n})" },
        { name: "finally", detail: "Run after promise settles\nทำงานหลัง Promise เสร็จสิ้น\nทำงานหลัง Promise สิ้นสุดไม่ว่าผลจะเป็นอย่างไร\nExample: fetchData().finally(() => { console.log(\"Done\"); });", insert: "finally(() => {\n\t\n})" }
    ],
    Element: [
        { name: "querySelector", detail: "Select first matching descendant\nเลือก Element แรกที่ตรงกับ Selector\nเลือก Element แรกที่ตรงกับ Selector\nExample: const button = document.querySelector(\".button\");", insert: "querySelector('selector')" },
        { name: "querySelectorAll", detail: "Select all matching descendants\nเลือก Element ทั้งหมดที่ตรงกับ Selector\nเลือก Element ทั้งหมดที่ตรงกับ Selector\nExample: const buttons = document.querySelectorAll(\"button\");", insert: "querySelectorAll('selector')" },
        { name: "addEventListener", detail: "Register an event listener\nเพิ่มตัวรับฟัง Event\nเพิ่มตัวรับฟัง Event\nExample: button.addEventListener(\"click\", (event) => { console.log(event); });", insert: "addEventListener('click', (event) => {\n\t\n})" }
    ],
    Event: [
        { name: "preventDefault", detail: "Prevent the default event action\nยกเลิกพฤติกรรมเริ่มต้นของ Event\nยกเลิกพฤติกรรมเริ่มต้นของ Event", insert: "preventDefault()" },
        { name: "stopPropagation", detail: "Stop event bubbling\nหยุดการกระจาย Event\nหยุดการกระจาย Event", insert: "stopPropagation()" }
    ]
};
function inferSimpleKind(document, receiver) {
    const text = document.getText();
    const escaped = receiver.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Rest parameters collect arguments into an Array (e.g. function sum(...num)).
    const restParameterPatterns = [
        new RegExp(`function\\s+[\\w$]*\\s*\\([^)]*\\.\\.\\.\\s*${escaped}\\b[^)]*\\)`),
        new RegExp(`\\([^)]*\\.\\.\\.\\s*${escaped}\\b[^)]*\\)\\s*=>`)
    ];
    if (restParameterPatterns.some(pattern => pattern.test(text)))
        return "Array";
    const patterns = [
        [new RegExp(`(?:const|let|var)\\s+${escaped}\\s*(?::\\s*[^=;]+)?=\\s*\\[`), "Array"],
        [new RegExp(`(?:const|let|var)\\s+${escaped}\\s*(?::\\s*[^=;]+)?=\\s*(?:["'\`])`), "String"],
        [new RegExp(`(?:const|let|var)\\s+${escaped}\\s*(?::\\s*[^=;]+)?=\\s*-?\\d`), "Number"],
        [new RegExp(`(?:const|let|var)\\s+${escaped}\\s*(?::\\s*Date)?\\s*=\\s*new\\s+Date\\s*\\(`), "Date"],
        [new RegExp(`(?:const|let|var)\\s+${escaped}\\s*(?::\\s*Promise\\s*<[^;=]+>)?\\s*=\\s*(?:Promise\\.|new\\s+Promise)`), "Promise"],
        [new RegExp(`(?:const|let|var)\\s+${escaped}\\s*(?::\\s*(?:HTMLElement|Element|HTML\\w+Element))?\\s*=\\s*document\\.(?:querySelector|getElementById)`), "Element"],
        [new RegExp(`(?:const|let|var)\\s+${escaped}\\s*(?::\\s*Event)?\\s*=\\s*event\\b`), "Event"]
    ];
    for (const [pattern, kind] of patterns)
        if (pattern.test(text))
            return kind;
    const annotation = new RegExp(`(?:const|let|var)\\s+${escaped}\\s*:\\s*(\\w+)`).exec(text);
    if (annotation) {
        const type = annotation[1].toLowerCase();
        if (type.endsWith("[]") || type.startsWith("array"))
            return "Array";
        if (type === "string")
            return "String";
        if (type === "number")
            return "Number";
        if (type === "date")
            return "Date";
        if (type.startsWith("promise"))
            return "Promise";
        if (type.includes("element") || type.includes("htmlelement"))
            return "Element";
        if (type === "event")
            return "Event";
    }
    return "Unknown";
}
function getReceiver(linePrefix) {
    const match = /([A-Za-z_$][\w$]*)\s*\.\s*$/.exec(linePrefix);
    return match?.[1];
}
const CONFIG_SECTION = "jsMethodsIntelliSense";
const CONFIG_KEYS = {
    methods: "enableMethodIntelliSense",
    snippets: "enableSnippets",
    filtering: "enableTypeFiltering"
};
function getConfig() {
    return vscode.workspace.getConfiguration(CONFIG_SECTION);
}
function isEnabled(key, fallback = true) {
    return getConfig().get(key, fallback);
}
async function setConfigValue(key, value) {
    await getConfig().update(key, value, vscode.ConfigurationTarget.Global);
}
function loadSnippets(extensionPath) {
    const filePath = path.join(extensionPath, "snippets", "javascript.code-snippets.json");
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}
async function showControlMenu(statusItem) {
    const options = [
        { label: "$(symbol-method) Method IntelliSense", description: `แนะนำเมธอดทั้งหมด: ${isEnabled(CONFIG_KEYS.methods) ? "ON" : "OFF"}`, action: "methods" },
        { label: "$(code) Code Snippets", description: `แสดง Snippets: ${isEnabled(CONFIG_KEYS.snippets) ? "ON" : "OFF"}`, action: "snippets" },
        { label: "$(filter) Type Filtering", description: `กรองเมธอดตามชนิดข้อมูล: ${isEnabled(CONFIG_KEYS.filtering) ? "ON" : "OFF"}`, action: "filtering" },
        { label: "$(check-all) Enable All", description: "เปิด Method IntelliSense และ Code Snippets", action: "allOn" },
        { label: "$(circle-slash) Disable All", description: "ปิด Method IntelliSense และ Code Snippets", action: "allOff" },
        { label: "$(gear) Open Settings", description: "เปิดการตั้งค่าของ JavaScript Methods IntelliSense", action: "settings" }
    ];
    const selected = await vscode.window.showQuickPick(options, {
        title: "JavaScript Methods IntelliSense",
        placeHolder: "เลือกความสามารถที่ต้องการควบคุม"
    });
    if (!selected)
        return;
    switch (selected.action) {
        case "methods":
            await setConfigValue(CONFIG_KEYS.methods, !isEnabled(CONFIG_KEYS.methods));
            break;
        case "snippets":
            await setConfigValue(CONFIG_KEYS.snippets, !isEnabled(CONFIG_KEYS.snippets));
            break;
        case "filtering":
            await setConfigValue(CONFIG_KEYS.filtering, !isEnabled(CONFIG_KEYS.filtering));
            break;
        case "allOn":
            await setConfigValue(CONFIG_KEYS.methods, true);
            await setConfigValue(CONFIG_KEYS.snippets, true);
            break;
        case "allOff":
            await setConfigValue(CONFIG_KEYS.methods, false);
            await setConfigValue(CONFIG_KEYS.snippets, false);
            break;
        case "settings":
            await vscode.commands.executeCommand("workbench.action.openSettings", "@ext:sea-tools.javascript-methods-intellisense");
            return;
    }
    updateStatusBar(statusItem);
    await showControlMenu(statusItem);
}
function updateStatusBar(statusItem) {
    const enabled = isEnabled(CONFIG_KEYS.methods) || isEnabled(CONFIG_KEYS.snippets);
    statusItem.text = `JS IntelliSense: ${enabled ? "ON" : "OFF"}`;
    statusItem.tooltip = "Click to manage JavaScript Methods IntelliSense";
    statusItem.accessibilityInformation = {
        label: `JavaScript IntelliSense ${enabled ? "on" : "off"}. Click to open controls.`
    };
}
function activate(context) {
    const selector = [
        { language: "javascript" },
        { language: "javascriptreact" },
        { language: "typescript" },
        { language: "typescriptreact" }
    ];
    const statusItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusItem.command = "jsMethodsIntelliSense.openControls";
    context.subscriptions.push(statusItem);
    context.subscriptions.push(vscode.commands.registerCommand("jsMethodsIntelliSense.openControls", () => showControlMenu(statusItem)));
    updateStatusBar(statusItem);
    statusItem.show();
    context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(event => {
        if (event.affectsConfiguration(CONFIG_SECTION))
            updateStatusBar(statusItem);
    }));
    const methodProvider = vscode.languages.registerCompletionItemProvider(selector, {
        provideCompletionItems(document, position) {
            if (!isEnabled(CONFIG_KEYS.methods))
                return undefined;
            const linePrefix = document.lineAt(position).text.slice(0, position.character);
            const receiver = getReceiver(linePrefix);
            if (!receiver)
                return undefined;
            const filter = isEnabled(CONFIG_KEYS.filtering);
            const kind = filter ? inferSimpleKind(document, receiver) : "Unknown";
            const candidates = kind === "Unknown"
                ? Object.values(methods).flat()
                : methods[kind];
            const unique = new Map(candidates.map(item => [item.name, item]));
            return [...unique.values()].map(method => {
                const item = new vscode.CompletionItem(method.name, vscode.CompletionItemKind.Method);
                item.detail = `${kind === "Unknown" ? "JavaScript method" : kind + " method"} — ${method.detail.split("\nExample:")[0]}`;
                item.documentation = new vscode.MarkdownString(method.detail.replace("\nExample: ", "\n\n**Example**\n\n```javascript\n") + "\n```");
                item.insertText = new vscode.SnippetString(method.insert);
                item.sortText = kind === "Unknown" ? `z_${method.name}` : `a_${method.name}`;
                return item;
            });
        }
    }, ".");
    context.subscriptions.push(methodProvider);
    const snippets = loadSnippets(context.extensionPath);
    const snippetProvider = vscode.languages.registerCompletionItemProvider(selector, {
        provideCompletionItems(document, position) {
            if (!isEnabled(CONFIG_KEYS.snippets))
                return undefined;
            const linePrefix = document.lineAt(position).text.slice(0, position.character);
            const matches = [];
            for (const [name, snippet] of Object.entries(snippets)) {
                const prefixes = Array.isArray(snippet.prefix) ? snippet.prefix : [snippet.prefix];
                const matchedPrefix = prefixes
                    .filter(prefix => linePrefix.endsWith(prefix))
                    .sort((a, b) => b.length - a.length)[0];
                if (!matchedPrefix)
                    continue;
                const item = new vscode.CompletionItem(matchedPrefix, vscode.CompletionItemKind.Snippet);
                item.detail = name;
                item.documentation = new vscode.MarkdownString(snippet.description ?? "");
                item.insertText = new vscode.SnippetString(Array.isArray(snippet.body)
                    ? snippet.body.join("\n")
                    : snippet.body);
                item.filterText = matchedPrefix;
                item.sortText = `a_${matchedPrefix}_${name}`;
                item.range = new vscode.Range(position.line, position.character - matchedPrefix.length, position.line, position.character);
                matches.push(item);
            }
            return matches;
        }
    }, ..."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_".split(""));
    context.subscriptions.push(snippetProvider);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map