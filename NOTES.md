# STORM OR SKY — 60 Routes, 24 Islands, 12 Planes · 构建 NOTES

悬赏 best-flight-game-20261220-1200（免费 $100/50 名额，2026-12-20 20:00 CST 开启，
12-21 20:00 截止；entryFeeUsd=null 已由主代理核实）。本局为升级轮：上一轮《云端邮差》
7 岛、四图同背景同姿势，盲轮 9,647/9,687 与 10,472/10,544（池底 0.4–0.7%）$0。
本轮唯一主变量 = 内容规模与场景多样性量级，不重复焦点/UI 小修（保留为卫生门）。

## 一句话观点与核心抉择

观点：晴朗速度感里赌路线——飞行游戏玩家要的是高度、速度与危险可读，赢在把
「抄近道还是保货物」画成分叉环本身。
抉择：要么穿风暴环抄近道省时但货物受损，要么绕晴空环保货但烧油迟到，
代价是赛季结算名次与飞机解锁进度。

## 竞争水位（诚实标注代理性质）

上一轮飞行冠军/付费线 2026-12-20 20:12 实查仍 Judging、placements held，未公布；
paid_min 用已核实标杆量级代理 = 60 路线（Alto 180 goals、Steambirds 24 飞机模式、
钓鱼冠军 96 物种，出处 expert-learning-log 2026-12-20 条）。这是代理量级，
不是实测付费线；真实总量 60 路线/24 岛/12 飞机/4 地貌全部在游戏内兑现，
tools/verify.mjs 计数断言 PASS。scale_variety_check.py 于写玩法代码前运行：
distinct_scene=4、biome=4、subject_state=4、system=4，content_total=60 paid_min=60，
title_numbers=[60,24,12]，PASS（规格 evidence/scale-spec.json）。

## 模板借用表（借结构骨架，不抄资产代码）

| 模板 | 借什么 | 落点 |
|---|---|---|
| Alto's Adventure | 一键动量、俯冲换速度、地貌段落 | 俯冲/爬升物理、4 地貌背景 |
| Steambirds | 机队名册、统计各异、解锁推进 | 12 飞机统计线+赛季点解锁 |
| 钓鱼冠军结构（96/24/12/7） | 标题三深度数字、四图四系统 | 标题 60/24/12；四图分叉/后果/机库/赛季图 |
| Tiny Wings | 坡度动量、晴朗色、速度线 | 速度随俯仰变化、晴空环奖励 |

## 本局实际加载技能落表

| 技能 | 用在哪 | 产物证据 |
|---|---|---|
| game-anything | 九步六查流程与证据门 | 本 NOTES 九步/六查逐项 |
| makefun-game-dev | 双门、规模门、检查器、提交配方 | evidence/*-spec.json 四检查器 PASS |
| arjun-character-archetypes | 飞行员剪影原型（大头盔+长围巾+大箱） | evidence/character-sheet.jpg |
| arjun-character-artist | 软陶土脸/服装/比例、大眼夸张表情 | hero-plane.png、pilot.png 定妆 |
| arjun-cartoon-style | squash-stretch 夸张搞笑（俯冲压扁、庆祝举箱） | 图1 squash 0.94、图3 举箱姿态 |
| arjun-animation | 关键姿态：俯冲/爬升/落地装货/庆祝 | 图1 俯冲、图2 爬升、图3 装货庆祝 |
| arjun-vehicle-artist | 12 飞机比例/面板/铆钉/功能可读 | drawMiniPlane 面板线+铆钉+涂装，图3 |
| arjun-environment-artist | 4 地貌模块化场景 | bg-lagoon/canyon/snow/map.jpg |
| arjun-lighting | 有源光径向衰减（闪电/灯塔/跑道灯） | glow() 二次衰减，effect 检查 PASS |
| create-game-assets | 成族生成锁母版、确定性后处理（抠图/裁切/转码）；捆绑脚本未审未运行 | prompt-ledger.json 6 条，检查 PASS |
| motion-design | 反馈时序（闪电闪屏、震屏、浮字、虚线流动） | stepFlight flash/shake/floaters |
| game-ui-ux | HUD 层级（仪表牌/进度条/赛季面板锚点） | hudPlaque、图4 赛季表 |

读了 arjun 各技能与 create-game-assets/motion-design/game-ui-ux 的 SKILL.md 前部：
arjun 强调剪影优先、比例语言、面板流与功能可读；create-game-assets 强调锁母版
成族生成+确定性规范化+不信生成网格；motion-design 强调情绪意图与主/次/环境层；
game-ui-ux 强调锚点布局与安全区。以上均已落到上表产物。

## 资产与提示词账本

6 张成族生成（4 地貌背景+主飞机定妆+飞行员庆祝姿态），共享软陶土锚点
（clay-smooth、暖光、奶油/陶土/青绿/芥末、禁荧光、禁文字）。原提示词存
prompt-ledger.json，prompt_ledger_check.py PASS（6 kept/0 rejected，单候选如实记）。
主飞机/飞行员奶油底色距抠图转 alpha PNG（确定性后处理），背景转 1280×720 JPG。
定妆 sheet evidence/character-sheet.jpg + 480px 小尺寸测试
evidence/character-sheet-480.jpg 目检：剪影/脸/围巾/货箱 480px 仍可读。
Flexoki 底：Paper #FFFCF0 / Black #100F0F，场景色晴朗但无荧光。

## 四图分镜（逐图不同场景/地貌/状态/系统）

图1 礁湖风暴分叉：飞机俯冲 banking 占屏宽 47%，风暴环 vs 晴空环+代价牌，
元素 4、文字 69 字符。图2 夜峡谷爬升：货物损伤后果（裂箱 −12%、完整度 64%）。
图3 雪原邮局落地装货：12 飞机选择条+5 货物。图4 群岛赛季地图：60 路线线网、
24 岛、赛季表与结算进度。

## 检查器数字（摆拍前）

- scale_variety_check.py：PASS（60/60、标题 60/24/12、四图 4/4/4/4）。
- screenshot1_focal_check.py：PASS focal_width=0.47 elements=4 text_chars=69
  edge_density=0.090 saliency_top8=0.204 value_range=0.66（v1 图实测，v3 复测见最终校验）。
- ui_belonging_check.py：PASS 4 元素（羊皮纸/木牌牌匾、衬线展示字、填充方差声明 8.0，
  实测牌面 tile 亮度标准差中位 31.9、最小 3.68，均 ≥3）。
- effect_integration_check.py：PASS 3 光效（径向二次衰减、最大 alpha 阶跃
  0.0053/0.0053/0.0133 每像素、有可见光源、screen 混合、代价只进 HUD 牌）。
- prompt_ledger_check.py：PASS 6 条。
- content_scale_check.py：ours=60 paid_min=60 ratio=100% depth_cap=5（天花板非分数）。

## 逻辑验证（tools/verify.mjs，30 种子×60 路线×3 策略，n=1800/策略）

- 纯风暴：胜率 63.5%、均分 508、货物完整度 39%、均时 137s（快但伤货）。
- 纯晴空：胜率 72.8%、均分 641、完整度 100%、均时 236s（保货但慢）。
- 混合：胜率 91.7%、均分 678、完整度 88%、均时 199s（判断力最优，无支配策略）。
- 消融（去掉货物损伤）：风暴均分 892、胜率 100%，全面支配晴空 641/混合 753——
  代价规则决定结果，不是装饰。计数断言 24 岛/12 飞机/60 路线/4 地貌全 PASS，
  同种子确定性 PASS。VERIFY PASS。

## 三轮视觉迭代

v1（evidence/v1-sheet.jpg）最差 3 问题：①图3 机库飞机条与主飞机/飞行员重叠、
卡片文字被裁；②图2 裂箱像漂浮标牌、风暴环被机翼遮；③展示字为几何无衬线，
与绘画世界不归属；另图1 标签文字 75 字符超预算。
v2 修：展示字换 Playfair 衬线、图1 标签减字至 69、机库主飞机/飞行员缩小重排、
卡片字号下调、图2 货箱放大、地图路线线变淡（evidence/v2-sheet.jpg）。
v2 最差 3 问题：①图3 说明文字仍被卡片遮、货物标签被标题牌压；②图4 岛屿像蛋、
绿冠缺失；③图2 裂箱姿态僵。v3 修：说明改左上小木牌、货物标签缩字、岛屿加
浅水环+绿冠、裂箱旋转下落（evidence/v3-sheet.jpg），终版四图即 v3。

## game-anything 九步

1. 澄清：悬赏合同+一句话观点+抉择句先行，规模规格 evidence/scale-spec.json 过门后才写玩法代码，过。
2. 风格批准：6 张软陶土成族资产先行目检，定妆 evidence/character-sheet.jpg 与 480px 测试可读，过。
3. 模板：借 Alto 动量/Steambirds 机队/钓鱼冠军数字结构，借用表在上，4 地貌背景成族，过。
4. 前两分钟：地图选路线→机库装货→飞行分叉，首屏即 60/24/12 与赛季表，截图 shot4 证据，过。
5. 可玩切片：60 路线/24 岛/12 飞机/5 货物全真实，verify 计数断言 6 项 PASS，过。
6. 修订：三轮视觉迭代 v1/v2/v3 截图与最差 3 问题逐轮记录在上节与 evidence/，过。
7. 验证：六查见下，检查器 5 个 PASS、verify 数字齐，过。
8. 打包：四截图 1280×720 各 ≤256KiB 存 screenshots/shot1..4.jpg，dossier 由 main.ts 写，过。
9. 发布：本局不提交不建仓不 bundle，交主代理按配方提交，本地 preflight PASS（0 failures）为据，过。

## game-anything 六查

1. 能开能玩：Chrome 真运行 4 场景截图+?auto=1 实播核心循环（地图→机库→飞行→落地结算），evidence/live-auto.jpg，过。
2. 新手知道做什么：图1 分叉环+代价牌 5 秒可读，元素 4/文字 69，焦点检查 PASS，过。
3. 风格成立：软陶土成族资产、定妆 480px 可读、四图四地貌，character-sheet 证据，过。
4. 好玩公平：30 种子三策略混合最优 678 分/91.7%，无支配策略，verify 数字在上，过。
5. 规则决定结果：消融去货物损伤后风暴 892 分/100% 胜率支配，分离明确，过。
6. 可靠重演：种子 RNG 确定性断言 PASS，?seed=&shot=1..4 冻结状态可复现，过。

## rubric 七维（诚实封顶：盲评未做，深度 ≤4）

机制可见性 4/5 — 图1 分叉环+代价+仪表同屏，缺倒计时同屏（图内为仪表牌）。
截图叙事 4/5 — 四图分叉/后果/机库/赛季图各讲一事，数字互证。
工艺细节 4/5 — 软陶土高细节、脸/服装/材质放大可读，机库小飞机为代码绘制略降档。
整合度 4/5 — 光效径向衰减、牌匾 UI 归属、接触阴影；环云为代码绘制与背景略有层次差。
系统深度 4/5 — 60/24/12 到代理量级且截图兑现，盲评未做封顶 4。
动效反馈 3/5 — 闪屏/震屏/浮字/虚线流动实播可见，无录屏证据封顶 3。
完成度 4/5 — 地图→机库→飞行→结算闭环、解锁与赛季表齐全。
总分 27/35（score.py 验算），否决项无，判定可提交保底、继续打磨最低分维。

## 最终校验

重开最终版真运行：本地 Chrome 服务 game/，?seed=7&shot=1..4 逐张复看全图
（evidence/v3-sheet.jpg）、图1 放大审计（evidence/zoom-shot1.jpg，脸/服装/材质
可读）、360px 缩略条（evidence/thumb360.jpg，图1 分叉与主飞机仍可读）、
灰度图（evidence/gray-shot1.jpg）；?auto=1 自动驾驶实播核心循环
（evidence/live-auto.jpg，GATE 1/6、仪表/计时/货物条实时）。
终版复跑：scale PASS（60/60）；focal PASS（宽 0.47/元素 4/文字 69/
edge_density=0.088/saliency=0.206/value_range=0.67）；ui PASS；effect PASS；
prompt_ledger PASS 6 条；verify PASS（混合 678 分/91.7% 最优，消融风暴 892/100%）；
score.py 4 4 4 4 4 3 4 = 27/35 SUBMITTABLE；preflight PASS（0 failures）；
main.ts 以 MAKEFUN_OUTPUT_DIR=/tmp/out-test 实跑写出 game/screenshots/dossier.json。
四截图 screenshots/shot1..4.jpg 为 1280×720，大小 141898/145841/181128/187264
字节，均 ≤256KiB。未完成项：盲评未做（深度封顶 4 已如实）、未提交（交主代理）。

## 第4轮迭代（截图缺陷修复，未改玩法/数字）

v3 复看发现 4 处截图缺陷，v4 最小修复（只动 game/index.html 绘制层）：
①图3 左下「12 PLANES — speed · armor · bays · fuel」牌左端裁切：牌宽
300→348、字号 15→14.5、中心 174→198，文字完整落在牌内、两端留白。
②Post Pup 卡统计字被小飞机压住左端缺字：卡内小飞机 94→78 宽并左移
（中心 cx+50→cx+45），名称/统计中心 cx+128→cx+136、字号 13.5/13→13/12.5，
「SPD 5 ARM 2 / BAYS 4 FUEL 5」全字可读，与机头留出间隙；其余 11 卡同排版。
③机库前两只棕色 X 框像占位箱：crateIcon 非裂箱改木纹横板+边框压条+
信封徽记+绳带，读作邮件木箱，与飞行员头顶木箱成族；裂箱保留 X 撑+裂纹。
④图2 右侧「−12%」被木屋遮挡一半：「−12%」改在裂箱上方不旋转绘制并加
深色描边，两只裂箱各一枚，完整可读、不再落到木屋/桥面上。
复拍：本地服务 game/ + Chrome headless，?seed=7&shot=2 / ?seed=7&shot=3，
1280×720，shot2.jpg 180385 字节、shot3.jpg 223446 字节，均 ≤256KiB；
新图全图目检四处缺陷消除。preflight PASS（0 failures）。
