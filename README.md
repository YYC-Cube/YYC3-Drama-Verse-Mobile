# DramaVerse — YYC3-Drama-Verse-Mobile

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Drama-Verse-Mobile/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Drama-Verse-Mobile/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-0.0.1-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-37%25-orange)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

DramaVerse 是一个短剧流媒体 App 的移动端全流程 UI 原型：60+ 屏幕覆盖启动引导、登录注册、订阅支付、剧集浏览与播放、直播、下载、评论互动与全部异常/空状态，基于 React 18 + Vite 6 + Tailwind CSS 4 + Radix UI 组件套件。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **60+ 屏幕的单文件状态机**（`src/app/App.tsx`，2298 行）：`SCREENS` 枚举 + `SCREEN_LABELS` 分组导航，从 Splash/Onboarding 到 Design System 页面的完整用户旅程。
- **账户与订阅流**：Welcome/Login/SignUp/OTP/忘记密码/重置密码，SubLanding → SubPlans → Payment → PaySuccess/PayFail 订阅支付模拟，PremiumLocked/UpgradeMembership 会员墙。
- **核心观看体验**：Home/Search/Categories/GenreDetail/DramaDetail/Episodes/Player，含 ResumePopup 续播、NextEpPopup 连播、PlayError 与 NoInternet 状态。
- **直播模块**：LiveHome/LivePlayer/LiveEnded。
- **内容与社交**：Watchlist、Comments、Reviews、ShareScreen、InviteFriends、Recommendations、ContinueWatchingDash。
- **个人中心与系统设置**：Profile/EditProfile/Notifications/Language、Account/Privacy/Security/AppPrefs/ThemeSettings、Downloads/StorageMgmt。
- **完备异常与空状态**：EmptyWatchlist/EmptyDownloads/NoSearchResults/NoNotifications/SessionExpired/AccountBlocked/ServerError/Maintenance 全覆盖。
- **设计系统页**：内置 DesignSystem 屏，汇总色板（品牌红 #e8175d × 紫罗兰 #7c3aed 渐变）与组件样式。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["src/app/App.tsx 屏幕状态机"]
    B --> C["账户/订阅流屏幕"]
    B --> D["浏览/播放/直播屏幕"]
    B --> E["设置/下载/社交屏幕"]
    B --> F["异常与空状态"]
    B --> G["ui/* shadcn/Radix 组件库"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`，高 100%） |
| `src/main.tsx` | React 应用入口 |
| `src/app/App.tsx` | 60+ 屏幕状态机、全局色板 `C`、组件（Btn/Input/DramaCard/BottomNav 等） |
| `src/app/components/ui/*` | shadcn/Radix UI 组件库 |
| `src/app/components/figma/ImageWithFallback.tsx` | 带降级的图片组件 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- UI 原型不含真实后端：登录/OTP/支付均为界面演示，无真实凭证处理、无真实支付、无上传、无追踪。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-drama-verse-mobile/README.md) · [架构说明](./docs/yyc3-drama-verse-mobile/yyc3-drama-verse-mobile-架构说明.md) · [快速开始与构建测试](./docs/yyc3-drama-verse-mobile/yyc3-drama-verse-mobile-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-drama-verse-mobile/yyc3-drama-verse-mobile-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

DramaVerse is a mobile full-flow UI prototype for a short-drama streaming app: 60+ screens covering onboarding, auth, subscription & payment, browsing & playback, live streaming, downloads, social interaction and every error/empty state, built with React 18, Vite 6, Tailwind CSS 4 and the Radix UI kit. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **60+ screen single-file state machine** (`src/app/App.tsx`, 2298 lines): a `SCREENS` enum with `SCREEN_LABELS` grouped navigation — the complete user journey from Splash/Onboarding to the Design System page.
- **Account & subscription flows**: Welcome/Login/SignUp/OTP/forgot/reset password, SubLanding → SubPlans → Payment → PaySuccess/PayFail simulation, PremiumLocked/UpgradeMembership walls.
- **Core viewing experience**: Home/Search/Categories/GenreDetail/DramaDetail/Episodes/Player, with ResumePopup, NextEpPopup, PlayError and NoInternet states.
- **Live module**: LiveHome/LivePlayer/LiveEnded.
- **Content & social**: Watchlist, Comments, Reviews, ShareScreen, InviteFriends, Recommendations, ContinueWatchingDash.
- **Profile & system settings**: Profile/EditProfile/Notifications/Language, Account/Privacy/Security/AppPrefs/ThemeSettings, Downloads/StorageMgmt.
- **Complete error & empty states**: EmptyWatchlist/EmptyDownloads/NoSearchResults/NoNotifications/SessionExpired/AccountBlocked/ServerError/Maintenance.
- **Design system page**: a built-in DesignSystem screen summarizing the palette (brand red #e8175d × violet #7c3aed gradient) and component styles.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["src/app/App.tsx screen state machine"]
    B --> C["Account / subscription screens"]
    B --> D["Browse / playback / live screens"]
    B --> E["Settings / downloads / social screens"]
    B --> F["Error & empty states"]
    B --> G["ui/* shadcn/Radix component library"]
```

### Security / Privacy

- The prototype has no real backend: login/OTP/payment are UI demos only — no real credentials, payments, uploads or tracking.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
