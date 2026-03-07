# 概要

Javascript学習用リポジトリ

# 目的
- サンプルアプリケーションの保存
  - CLIアプリ
  - ToDoアプリ
- サンプルアプリケーションのカスタマイズによるJavascript学習

# 環境

wsl2 + Docker Desktop

**Docker Image**
`node:24-alpine`

## 事前準備
リポジトリをクローンした後、以下コマンドを一度だけ実行
```bash
bash scripts/setup.sh
source ~/.bashrc
# 以降、次のエイリアスが使用可能
# dnode: nodeのエイリアス
# dnpm: npmのエイリアス

dnpm install
```

## CLIアプリ確認コマンド
```bash
# gfm OFF
dnode nodecli/main.js nodecli/sample/sample.md

# gfm ON
dnode nodecli/main.js --gfm nodecli/sample/sample.md

# ユニットテスト
dnpm test
```

## TODOアプリ確認用
```bash
cd todoapp/
dnpx --yes @js-primer/local-server
```
その後、<http://localhost:3000> にアクセスし、挙動を確認する。

# 参考

https://jsprimer.net/use-case/setup-local-env/
