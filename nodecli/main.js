// console.log("Hello World!");
// console.log(process.argv);

// import * as util from "node:util";

// // コマンドライン引数をparseArgs関数でパースする
// const {
//     positionals
// } = util.parseArgs({
//     // オプションやフラグ以外の引数を渡すことを許可する
//     allowPositionals: true
// });
// // ファイルパスをpositionals配列から取り出す
// const filePath = positionals[0];
// console.log(filePath);

// import * as util from "node:util";
// import { readFile } from "node:fs/promises";

// const { positionals } = util.parseArgs({
//     allowPositionals: true
// });
// const filePath = positionals[0];
// // ファイルをUTF-8として非同期で読み込む
// readFile(filePath, { encoding: "utf8" }).then(file => {
//     console.log(file);
// }).catch(err => {
//     console.error(err.message);
//     process.exit(1);
// });

// import * as util from "node:util";
// import { readFile } from "node:fs/promises";
// import { marked } from "marked";

// const { 
//     values,
//     positionals
// } = util.parseArgs({
//     allowPositionals: true,
//     options: {
//         gfm: {
//             type: "boolean",
//             default: false,
//         }
//     }
// });
// const filePath = positionals[0];
// // ファイルをUTF-8として非同期で読み込む
// readFile(filePath, { encoding: "utf8" }).then(file => {
//     // MarkdownをHTML文字列に変換
//     const html = marked.parse(file, {
//         // GitHubにおけるMarkdownの仕様。無効にすると、例えばリンクはただの文字列になる。
//         gfm: values.gfm
//     });
//     console.log(html);
// }).catch(err => {
//     console.error(err.message);
//     process.exit(1);
// });

import * as util from "node:util";
import { readFile } from "node:fs/promises";
import { md2html } from "./md2html.js";

const { 
    values,
    positionals
} = util.parseArgs({
    allowPositionals: true,
    options: {
        gfm: {
            type: "boolean",
            default: false,
        }
    }
});
const filePath = positionals[0];
// ファイルをUTF-8として非同期で読み込む
readFile(filePath, { encoding: "utf8" }).then(file => {
    // MarkdownをHTML文字列に変換
    const html = md2html(file, {
        // GitHubにおけるMarkdownの仕様。無効にすると、例えばリンクはただの文字列になる。
        gfm: values.gfm
    });
    console.log(html);
}).catch(err => {
    console.error(err.message);
    process.exit(1);
});
