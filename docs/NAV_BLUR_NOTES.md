# Nav 毛玻璃背景（自用备忘）

目标：顶部导航在内容滚动时保持“磨砂玻璃/毛玻璃”效果（半透明背景 + 背景模糊 + 细边框）。

## 实现位置

- 组件：`landing/src/components/Header.astro`
- 关键：`<header data-site-header class="...">` 的 class 组合

## 当前使用的 class

```txt
bg-white/70 backdrop-blur dark:bg-[rgb(var(--bg))]/70
border-b border-[rgb(var(--card-border))]
fixed left-0 right-0 top-0 z-50
```

含义：
- `bg-white/70`：亮色模式 70% 透明白底
- `backdrop-blur`：对 header 背后的页面内容做模糊（毛玻璃核心）
- `dark:bg-[rgb(var(--bg))]/70`：暗色模式用主题背景色（`--bg`）并保持 70% 透明
- `border-b ...`：底部细分割线，增强层次

## 临时移除/恢复

### 移除毛玻璃（变成纯色 nav）
- 去掉：`backdrop-blur`
- 把半透明改成不透明，例如：
  - 亮色：`bg-white`
  - 暗色：`dark:bg-[rgb(var(--bg))]`

### 恢复毛玻璃（回到当前效果）
- 加回：`backdrop-blur`
- 背景改回半透明：
  - `bg-white/70`
  - `dark:bg-[rgb(var(--bg))]/70`

