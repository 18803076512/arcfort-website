# ArcFort Weld 海外搜索基线和优先市场筛选

使用 [Google Search Console](https://search.google.com/search-console) 中已有的
`arcfortweld.com` 域名资源。脚本只读本地 CSV，无需登录令牌、插件订阅或新建资源。
每次运行比较同一筛选口径的两个相邻 28 天周期。工具不会修改任何网站、Google 账户、销售台账或仓库中的正式证据。

## 1. 选择日期和报告

在「效果」的搜索结果报告中选择「网页」搜索。先清空其他筛选条件。按美国太平洋日期排除当天和此前两天。若 Google 尚未完整处理剩余日期，继续向前选到完整日。首尾两天都计入。用「自定义」分别导出前期和本期，关闭「比较」。两期之间不能有重叠或空档。遇到 Last 7 days 或过去 3 个月等明确与 28 天冲突的常见相对周期时，脚本会中止。其余不能确定起止日期的标签仍需人工核对。

例如，本期为 2026-11-20 至 2026-12-17 时，前期为 2026-10-23 至 2026-11-19。此例仅说明日期算法。记录报告的资源、筛选方式、数据最新日期和导出时间。建议使用英文界面，避免下载文件名或筛选说明因语言变化而无法识别。

| 分析目的                  | 参数              | 新增筛选条件                                         | 对应指标                             |
| ------------------------- | ----------------- | ---------------------------------------------------- | ------------------------------------ |
| 观察海外自然搜索点击      | `--site`          | 无                                                   | 全站海外点击及展示                   |
| 观察海外非品牌曝光        | `--nonbrand`      | 查询 → 自定义正则表达式 → **不匹配**下方品牌表达式   | 可观察的海外非品牌展示               |
| 筛选经销商及 OEM 重点市场 | `--priority`      | 网页 → 自定义正则表达式 → **匹配**下方商业页面表达式 | 五个重点页的海外点击、展示和候选国家 |
| 单独核对焊机采购指南      | `--machine-guide` | 网页 → 自定义正则表达式 → **匹配**下方单页表达式     | 单页海外国家表现                     |

**单页表达式**

```text
^https://www\.arcfortweld\.com/guides/welding-machine-sourcing-checklist$
```

仅用 Google 网页搜索。复制完整表达式，保留首尾锚点和反斜线。两期分别使用相同的单页筛选，不能复用全站、非品牌或五个重点页的导出。Bing 引荐、邮件数量和 Google 点击需分开观察。

**品牌表达式**

```text
(?i)arc[ ._-]*fort|埃勒森|ailesen
```

第 2 版增加主体名称 Ailesen。前后两期需按同一新版表达式重新导出，旧口径不得混入。非品牌汇总新增 `brandFilterVersion`，值为 `arcfort-ailesen-v2`。五个重点页和全站统计口径保持不变。

**商业页面表达式**

```text
^https://www\.arcfortweld\.com/(distributor-supply|oem-service|products/mig-mag-torch-parts|products/tig-torch-parts|products/plasma-cutting-consumables)$
```

每个口径独立导出两次。只做市场筛选时，只需 `--priority` 的前后两份。全站、非品牌和五页三种口径合计六份。另查焊机采购指南再增加两份，共八份。请勿额外指定国家、设备、搜索外观或其他条件。若 CSV 只列出正则文本，无法从文件判断匹配方向，运行前须在 Google 界面确认。查询过滤可能去掉匿名查询，因此非品牌数字仅代表该筛选下可见的数据。

## 2. 解压并运行

选择 CSV 下载。将每份下载解压到不同的私有文件夹，放在代码仓库以外。只需保留以下三份表，其他表格不会被脚本读取。

- `Chart.csv` 或 `Dates.csv`，只保留一个，含日期、点击次数和展示次数。
- `Countries.csv`，含国家或地区、点击次数和展示次数。
- `Filters.csv`，含筛选条件及其值。

中文界面导出可以按表格内容改为上述文件名，保留原始列和值。支持 UTF-8、逗号分隔、英文和常见简体中文列名。日期为 `YYYY-MM-DD`，每个文件最多 1 MiB。脚本不会解析 ZIP、XLSX、查询词表或网址明细。不要将原始导出、账户信息、买家资料或本地路径加入 Git。

在项目根目录使用 Node.js 22.13 或更高版本。下例假设四组报告目录位于个人私有目录 `ArcFort-GSC` 下，每个口径分别有 `before` 和 `current` 子目录。

```bash
GSC="$HOME/ArcFort-GSC"
node --experimental-strip-types scripts/search-console-markets.ts --site "$GSC/site/before" "$GSC/site/current"
node --experimental-strip-types scripts/search-console-markets.ts --nonbrand "$GSC/nonbrand/before" "$GSC/nonbrand/current"
node --experimental-strip-types scripts/search-console-markets.ts --priority "$GSC/priority/before" "$GSC/priority/current"
node --experimental-strip-types scripts/search-console-markets.ts --machine-guide "$GSC/guide/before" "$GSC/guide/current"
```

需要查看正则、验证本地工具时可执行以下命令，无需真实数据。

```bash
node --experimental-strip-types scripts/search-console-markets.ts --help
node --experimental-strip-types scripts/test-search-console-markets.ts
```

## 3. 解读输出

- 每期的 `dateFilter` 显示筛选表的日期核验结果。若能读出明确的起止日期，程序会逐期与每日图表比对。匹配则记录 `matched`，存在差异则停止分析。自定义、日期省略或月日顺序不明确时记录 `operator-review`，请对照 Google 页面逐期核验。日期相同也需要核对域名和其他筛选项。

- `chartTotals` 使用每日图表汇总。点击率由总点击除以总展示重新计算。平均排名按展示次数加权，可能受导出精度影响。排名数据缺失时显示 `null`。
- `observedOverseasRows` 汇总可识别的海外国家行。本次运营口径单独排除 CN、HK、MO、TW 及无法识别的国家行。总点击和非品牌展示分别看对应命令的结果。全站、非品牌和商业页面有重叠，不能相加。
- `clicks` 与 `impressions` 的 `delta` 是本期减前期，`percent` 是变化百分比。前期为零时只看绝对增量。没有国家行时保留空值。任何一期国家汇总与图表不一致，或存在未知国家时，暂停计算海外变化率及差值。
- `guideCountries` 仅在 `--machine-guide` 输出，按国家代码排序，保留两期可见的全部海外国家，未出现的值保留为空。此范围的 `candidates` 始终为空数组，`eligibleMarkets` 为 `null`。
- `candidates` 只在 `--priority` 下生成。按本期至少 50 次展示且至少 2 次点击筛选，再按点击、展示从高到低排列，同分时按国家代码升序。最多列出 3 个，数量不足时不补位。前期无对应记录时，前期值保持空白。
- 本期末距执行日超过 35 天，或本期出现未知国家和国家汇总缺口，暂停市场筛选。前者沿用[历史基线的内部复核周期](../../knowledge-base/seo/search-console-baseline.md)。日期已结束仍需在 Google 界面核实数据是否完整。若文件混用、表头异常或条件不一致，应从同一资源重新导出，避免手工修改数据凑数。

## 4. 业务复核

由负责人逐个核对候选市场的产品匹配度和真实询盘。回到 Search Console，在相同日期、商业页面范围内分国家查看具体查询、网页和设备。经销批量采购优先检查 `/distributor-supply`，贴牌意图检查 `/oem-service`，零件选型检查 MIG、TIG 和等离子品类页。优先完善现有页面及对应指南的链接，保留规范网址与索引状态。

搜索点击无法替代 GA4 的去重目标访问、真实收件、人工首答或报价。市场候选只为业务复核提供顺序。留存经过审核的日期和汇总结果，未经核实的情况继续标记为未知。
