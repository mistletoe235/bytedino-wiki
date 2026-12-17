# Wiki 脚本图片本地化工具

这个工具用于重新生成 `cocube-learn` 活动文档中的 MicroBlocks 脚本 PNG。

它不会 OCR 或直接修改图片文字，而是读取 PNG 里保存的 `GP Script` 元数据，切换到目标语言后重新渲染图片。因此要求源 PNG 必须是从 MicroBlocks IDE 导出的脚本图片，并且包含脚本元数据。

## 适用场景

典型目录结构如下：

```text
data/activities/<activity>/
  locales/cn/files/scriptImage....png
  locales/cn/files/allScripts....png
  locales/en/files/
  locales/es/files/
```

工具会从源语言目录读取：

- `scriptImage*.png`
- `allScripts*.png`

然后覆盖写入目标语言目录中的同名文件。

默认行为：

- 源语言：`cn`
- 目标语言：`en es`
- 单脚本图片导出比例：`200%`
- 多脚本图片导出比例：`200%`

## 使用方法

从仓库的 `gp/` 目录运行：

```sh
cd /Users/mac/Documents/pjlab/cocube/mb_official/smallvm/gp
./gp-mac runtime/lib/* loadIDE.gp ../misc/wiki-script-images/renderLocalizedScriptImages.gp - \
  --activityDir /Users/mac/Documents/pjlab/cocube/wiki/cocube-learn/data/activities/cocube_external_06_midi_map
```

指定目标语言：

```sh
./gp-mac runtime/lib/* loadIDE.gp ../misc/wiki-script-images/renderLocalizedScriptImages.gp - \
  --activityDir /path/to/activity \
  --targetLocales en es
```

指定源语言和导出比例：

```sh
./gp-mac runtime/lib/* loadIDE.gp ../misc/wiki-script-images/renderLocalizedScriptImages.gp - \
  --activityDir /path/to/activity \
  --srcLocale cn \
  --targetLocales en es \
  --scriptScale 200 \
  --allScriptsScale 200
```

如果脚本 PNG 里有需要翻译的字符串常量，例如 `sayIt '识别到前进指令！'`，
可以在活动根目录添加 `script-string-translations.tsv`：

```text
# locale	fileName	source	translation
en	scriptImage3963949.png	识别到前进指令！	Forward command recognized!
es	scriptImage3963949.png	识别到前进指令！	Orden de avance reconocida!
```

也可以显式指定翻译表：

```sh
./gp-mac runtime/lib/* loadIDE.gp ../misc/wiki-script-images/renderLocalizedScriptImages.gp - \
  --activityDir /path/to/activity \
  --scriptStringTranslations /path/to/script-string-translations.tsv
```

## 参数

- `--activityDir`：必填，活动根目录，例如 `.../data/activities/cocube_external_06_midi_map`。
- `--srcLocale`：源语言目录名，默认 `cn`。
- `--targetLocales`：一个或多个目标语言目录名，默认 `en es`。
- `--scriptScale`：单个脚本图片的导出比例，默认 `200`。
- `--allScriptsScale`：多脚本图片的导出比例，默认 `200`。
- `--scriptStringTranslations`：可选，脚本字符串常量翻译表。未指定时，如果活动根目录存在
  `script-string-translations.tsv`，工具会自动读取。

## 注意事项

- 目标目录中已有同名文件会被覆盖。
- 生成前请确认 `locales/<目标语言>/files` 目录已经存在。
- 运行时可能看到 `File not found: img/...` 之类的 GP 图标提示；只要最终输出了 `Rendering <locale> <file>` 且进程正常退出，一般不影响脚本 PNG 的生成。
- 如果日志里出现 `Unknown library: ...`，说明某个脚本依赖的 `.ubl` 库没有在 `gp/Libraries` 中找到，需要先补齐库文件再重新运行。
- 生成后建议抽样打开英文和西班牙语图片，确认积木文字已经本地化。
