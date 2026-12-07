# 样式层约定（v2 零行为变更）

## 文件职责

| 文件 | 职责 | 默认引入 |
|---|---|---|
| `tokens.css` | 颜色 / 圆角 / 间距 / 宽度 / 阴影 / 字体令牌 | 是 |
| `base.css` | 全局排版、页面底色、链接、焦点环 | 是 |
| `element.css` | Element Plus 基础变量映射（不含主色） | 是 |
| `element-brand.css` | 品牌主色整族覆盖 | **否**（试点通过后再开） |

## 三条硬规则

1. **颜色只写变量**：`#hex` 只允许出现在 `tokens.css` 与 `element-brand.css`，页面里一律用 `var(--c-*)`。
2. **不写 `!important`**：需要提高优先级时，缩小选择器范围或使用变量映射。
3. **不写改布局的组件选择器**：禁止 `.el-button{width/height/display/position}` 这类规则；只允许颜色、圆角、字体、阴影。

## 页面宽度

- 表单页：`var(--w-form)`（720）
- 内容页：`var(--w-content)`（980）
- 数据页：`var(--w-wide)`（1240）

认证页（登录 / 注册）是 360px 固定卡片，不套宽度令牌。

## 主色启用流程

1. 三页试点（Dashboard / Chat / Report）视觉走查通过
2. 在 `main.ts` 追加 `import './styles/element-brand.css'`
3. 全站逐页走查，确认 hover / disabled / tag / alert 无蓝色残留
