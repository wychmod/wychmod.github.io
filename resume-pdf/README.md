# PDF 简历制作工程

基于 HTML + Playwright Chromium 精确排版导出 A4 PDF 简历，并自动检查每页是否溢出（`overflowPx`）及页底留白（`gapBeforeFooterPx` / `contentBottomPct`）。

## 目录结构

```text
resume-pdf/
├── build_resume.js                                      # PDF 导出脚本（带版面指标检测）
├── package.json                                         # 依赖与快捷构建命令
├── source/
│   ├── resume-stepfun.html                              # 阶跃星辰定制版源码
│   ├── resume-tencent-harness.html                      # 腾讯 Harness 评测（办公 Agent）定制版源码
│   ├── resume-dcd.html                                  # 懂车帝 Agent 测试开发定制版源码
│   ├── resume-master.html                               # 通用/主模板源码
│   └── resume-photo.jpg                                 # 证件照（HTML 内相对路径 ./resume-photo.jpg）
├── dist/
│   ├── 韦语轩-阶跃星辰-测试开发工程师(数据生产平台).pdf # 阶跃星辰 PDF
│   ├── 韦语轩-腾讯-Harness评测工程师(办公Agent).pdf     # 腾讯 Harness 评测 PDF
│   └── 韦语轩-懂车帝-Agent测试开发工程师.pdf            # 懂车帝 Agent 测试开发 PDF
└── interview/
    └── 腾讯-Harness评测(办公Agent)-面试场景模拟与话术.md # 面试场景模拟与追问剧本
```

## 在新电脑上使用

1. 安装依赖与 Chromium（需要 Node.js >= 20）：

```bash
cd resume-pdf
npm install
npx playwright install chromium
```

2. 导出简历 PDF：

```bash
# 导出阶跃星辰定制版（默认）
npm run build:stepfun

# 导出腾讯 Harness 评测（办公 Agent）定制版
npm run build:tencent

# 导出懂车帝 Agent 测试开发定制版
npm run build:dcd

# 导出通用/主模板版
npm run build:master

# 自定义输入与输出路径
node build_resume.js source/resume-stepfun.html dist/自定义文件名.pdf
```

3. 排查排版溢出：

执行后终端会打印 `LAYOUT_METRICS`：
- `overflowPx` 为 `0` 表示未溢出当前 A4 页；大于 `0` 时需微调对应 `.page` 的间距或文案长度。
- `contentBottomPct` 可用于检查每页内容占比与视觉平衡。
