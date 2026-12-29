[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Fixed the browser module registration after renaming the package to `dsh-composer-quill-codex`. The client bundle now registers its lazy factory with the new package id, and the host-side client-module self-check looks for the same id.
- Fixed local-profile source detection to read the new dependency name. Existing desktop profiles still need their bundle/dependency entries re-linked to the new name once; this repository cannot rewrite a user's profile.
- The 424-test smoke suite and browser regression suite cover the new module id and client-module graph registration.

<a name="简体中文"></a>
## 简体中文

- 修复包名改为 `dsh-composer-quill-codex` 后浏览器模块注册不上的问题。客户端 bundle 现在用新包名注册 lazy factory，宿主侧的 client-module 自检也检查同一个 id。
- 修复本地 profile 来源识别，改为读取新的依赖名。已有的 desktop profile 仍需把 bundle/依赖项重新链接到新包名一次；仓库本身不能修改用户 profile。
- 424 条 smoke 测试和浏览器回归覆盖新的模块 id 与 client-module graph 注册。
