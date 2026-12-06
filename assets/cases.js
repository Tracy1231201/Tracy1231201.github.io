window.CASES = {
  "platform": {
    kicker: "深度案例 01 · 政务数据平台 · 高凌信息",
    title: "AIoT 智慧声环境管理平台",
    verdict: "把逐项目定制的噪声监测，做成能复制到 15 省 30 市的标准化 SaaS——单点交付变成可复用的产品能力。",
    meta: ["2022.5 – 2026.1", "产品负责人（0 → 1 与标准化）", "环保监管 / 运维 / 客服三方使用"],
    body: `<div class="case-gallery">
            <div class="case-gallery-head"><span>关键界面</span><em>点击放大 · 可左右切换</em></div>
<div class="shot" data-slug="platform" data-count="9" data-start="0">
              <img class="shot-img" alt="省域噪声监测平台大屏，地图上分布监测站点与实时噪声值" width="900" height="600" fetchpriority="high" decoding="async" src="assets/img/platform/s1.webp?v=3">
              <img class="shot-img" alt="" aria-hidden="true">
              <button class="shot-nav prev" type="button" aria-label="上一张">‹</button>
              <button class="shot-nav next" type="button" aria-label="下一张">›</button>
              <span class="shot-count">1 / 9</span>
              <span class="shot-expand">点击放大</span>
            </div>
            <div class="thumbs" aria-label="界面缩略图"></div>
            <figure class="demo" data-demo="platform" hidden>
              <img alt="平台核心操作演示动图" width="900" height="600" loading="lazy" decoding="async">
              <figcaption class="demo-cap">核心操作演示（15 秒）：超标告警 → 声源识别 → 自动建单</figcaption>
            </figure>
          </div>

          <section class="case-block">
            <h3><span>01</span>我接手时面对的三个卡点</h3>
            <ul class="pains">
              <li><span class="pi">01</span><span><b>每个项目都在重做一遍。</b>噪声监测以定制项目交付，界面、报表、流程按客户改，<span class="why">代价是边际成本不下降，换一个城市就要重开一轮；真正难的是抽象出"哪些是共性、哪些必须配置"。</span></span></li>
              <li><span class="pi">02</span><span><b>超标了，追不到声源。</b>系统只报"这里吵"，要靠人工听录音判断是施工、交通还是社会生活噪声，<span class="why">小时级的人工听审，取证时还说不清依据。</span></span></li>
              <li><span class="pi">03</span><span><b>一线靠人工查资料、做报表。</b>客服与业务回答问题翻文档，BI 报表靠人工取数，<span class="why">响应慢、口径还不一致——这两个问题后来分别用 RAG 与报表 Agent 解。</span></span></li>
            </ul>
          </section>

          <section class="case-block">
            <h3><span>02</span>方案与取舍</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>决策点</th><th>当时的选项</th><th>选择与代价</th></tr></thead>
                <tbody>
                  <tr><td>产品形态</td><td>继续做定制项目 / 抽象成标准化 SaaS</td><td><span class="pick">选标准化 + 配置化</span>；放弃部分客户的个性化诉求，用"表单 / 流程 / 报表"三类配置能力接住差异</td></tr>
                  <tr><td>声源识别路线</td><td>自研声学模型 / 通用音频模型直接调 / 迁移成熟模型</td><td><span class="pick">选迁移 YAMNet 做声源分类</span>；放弃自研训练，把资源放在样本积累与阈值策略上</td></tr>
                  <tr><td>告警定位</td><td>自动判定并直接处罚 / 辅助取证 + 人工复核</td><td><span class="pick">选辅助取证</span>；放弃"全自动执法"，换来可解释、可追溯，也换来一线愿意用</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>03</span>AI 技术栈</h3>
            <div class="stack">
              <div class="stack-node"><b>采集层</b><em>微站 / 中心站声级计，秒级 Leq 上报</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>数据层</b><em>消息接入 → 时序库；分钟/小时聚合分层</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>识别层</b><em>YAMNet 声学模型做声源分类</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>决策层</b><em>置信度阈值 + 多帧确认 + 人工复核池</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>应用层</b><em>超标预警 → 自动建单 → 派发 → 闭环</em></div>
            </div>
            <p class="stack-note">产品侧我负责的是识别之后的三个旋钮：阈值定在哪、要不要多帧确认、什么情况转人工复核——模型给概率，边界由产品定。</p>
          </section>

          <section class="case-block">
            <h3><span>04</span>模型与策略迭代</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>版本</th><th>评测暴露的问题</th><th>改动</th><th>结果</th></tr></thead>
                <tbody>
                  <tr><td>v1 单帧阈值</td><td>偶发噪声（风雨、爆音）触发误报，运维不信任告警</td><td>加多帧确认，把"一次命中"改为"连续命中"</td><td>偶发误报被压住，告警可信度回升</td></tr>
                  <tr><td>v2 多帧确认</td><td>未知声源被硬分到已有类别，识别结果不可解释</td><td>低置信度不分类、进人工复核池；复核结果回流成样本</td><td>识别准确率 ≥85%，未知类别有出口</td></tr>
                  <tr><td>v3 反馈闭环</td><td>复核结果只用了当次，没有沉淀</td><td>把复核记录结构化回写，作为下一轮阈值与样本调整依据</td><td>人工听审从小时级到分钟级</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>05</span>结果与验证</h3>
            <ul class="results">
              <li><b>15 省 / 30 市</b><span>平台复制落地</span><small>口径：已交付的省、市级平台数量</small></li>
              <li><b>2.2 亿</b><span>2024 年累计合同额</span><small>口径：参与投标项目的合同总额</small></li>
              <li><b>≥ 85%</b><span>声源识别准确率</span><small>口径：固定评测集上的分类准确率</small></li>
              <li><b>小时 → 分钟</b><span>噪声溯源耗时</span><small>口径：人工听审改为模型初筛 + 复核</small></li>
            </ul>
          </section>`
  },
  "rag": {
    kicker: "深度案例 02 · 企业 AI 应用 · 高凌信息",
    title: "企业级 RAG 知识库 + 飞书机器人",
    verdict: "企业知识问答的难点不在生成，而在\"该找到的找到了吗\"和\"不该答的时候拒了吗\"。",
    meta: ["高凌信息 · 0 → 1", "产品负责人（两款 AI 应用之一）", "客服 / 一线业务使用，接入企微与飞书"],
    body: `<div class="case-gallery">
            <div class="case-gallery-head"><span>关键界面</span><em>点击放大 · 可左右切换</em></div>
<div class="shot" data-slug="rag" data-count="3" data-start="0">
              <img class="shot-img" alt="企业知识库总览：文档目录与分段内容" width="900" height="600" decoding="async" src="assets/img/rag/s1.webp?v=3">
              <img class="shot-img" alt="" aria-hidden="true">
              <button class="shot-nav prev" type="button" aria-label="上一张">‹</button>
              <button class="shot-nav next" type="button" aria-label="下一张">›</button>
              <span class="shot-count">1 / 3</span>
              <span class="shot-expand">点击放大</span>
            </div>
            <div class="thumbs" aria-label="界面缩略图"></div>
            <figure class="demo" data-demo="rag" hidden>
              <img alt="知识库问答与引用溯源演示动图" width="900" height="600" loading="lazy" decoding="async">
              <figcaption class="demo-cap">演示（15 秒）：提问 → 命中片段 → 带引用作答 → 低置信转人工</figcaption>
            </figure>
          </div>

          <section class="case-block">
            <h3><span>01</span>三个卡点</h3>
            <ul class="pains">
              <li><span class="pi">01</span><span><b>通用大模型直接答，会编。</b><span class="why">答案没来源、口径不可控，且企业数据与政务数据不能出域——这两条直接否决了公有云直答。</span></span></li>
              <li><span class="pi">02</span><span><b>知识散在文档里，且版本不一。</b><span class="why">同一个问题三份文件三种说法，检索出来的东西本身就不一致。</span></span></li>
              <li><span class="pi">03</span><span><b>改好了 A，坏了 B。</b><span class="why">没有回归集，每次都靠"感觉变好了"，这是 AI 产品最容易失控的地方。</span></span></li>
            </ul>
          </section>

          <section class="case-block">
            <h3><span>02</span>方案与取舍</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>决策点</th><th>当时的选项</th><th>选择与代价</th></tr></thead>
                <tbody>
                  <tr><td>技术路线</td><td>通用大模型直答 / Dify、FastGPT 等私有化 RAG / 自建检索 + 生成</td><td><span class="pick">选自建（Milvus 检索 + DeepSeek 生成）</span>；放弃开箱即用，换来数据不出域与链路可控</td></tr>
                  <tr><td>防幻觉</td><td>靠提示词约束 / 检索不到就拒答 + 强制引用</td><td><span class="pick">选三层机制</span>：仅依据检索内容作答、低相似度转人工、答案强制溯源；代价是拒答率上升</td></tr>
                  <tr><td>迭代方式</td><td>按用户反馈逐条改 / 建固定评测集做回归</td><td><span class="pick">选评测集回归</span>；代价是前期要投入标注，但换模型、改切片时心里有数</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>03</span>AI 技术栈</h3>
            <div class="stack">
              <div class="stack-node"><b>知识治理</b><em>文档清洗、去重、按标题层级切分</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>向量化</b><em>切分块 → 向量入库</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>检索</b><em>Milvus 相似度检索 + 相似度阈值</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>生成</b><em>DeepSeek，仅依据检索内容作答</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>产品化</b><em>引用溯源 + 转人工 + 企微 / 飞书机器人</em></div>
            </div>
            <p class="stack-note">"低相似度转人工"这条规则是我定的：宁可让人回一句，也不让模型猜一句——这是企业场景和玩具 Demo 的分界线。</p>
          </section>

          <section class="case-block">
            <h3><span>04</span>模型与策略迭代</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>版本</th><th>评测暴露的问题</th><th>改动</th><th>结果</th></tr></thead>
                <tbody>
                  <tr><td>v1 通用模型直答</td><td>文档里没有的也照答，编造条款与参数</td><td>改为检索增强，只允许基于检索片段作答</td><td>编造明显减少，但出现"该答不答"</td></tr>
                  <tr><td>v2 RAG + 引用</td><td>引用对不上原文，用户不敢信</td><td>强制返回原文片段与出处，答案与来源一起展示</td><td>可核对，客服敢直接转给客户</td></tr>
                  <tr><td>v3 评测集回归</td><td>换切片与模型后，旧问题回退无人察觉</td><td>固定评测集，每次改动跑回归；低相似度转人工兜底</td><td>回答准确率与转人工率可被持续治理</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>05</span>结果与验证</h3>
            <ul class="results">
              <li><b>2 款 AI 应用</b><span>0 → 1 落地</span><small>RAG 知识库、BI 报表生成 Agent</small></li>
              <li><b>3 层</b><span>防幻觉机制</span><small>仅依据检索内容 / 低相似度转人工 / 强制溯源</small></li>
              <li><b>1 套</b><span>固定评测集与回归流程</span><small>换模型、改切片都跑一遍</small></li>
              <li><b>企微 / 飞书</b><span>两个入口直接问答</span><small>飞书侧经 MCP 接入</small></li>
            </ul>
          </section>`
  },
  "sound": {
    kicker: "深度案例 03 · AI 能力 · 高凌信息",
    title: "AI 声源识别",
    verdict: "识别准不准是模型问题，敢不敢用是阈值、多帧与复核池的设计问题——我定的是后者。",
    meta: ["高凌信息 · AIoT 平台核心能力", "产品负责人", "用于超标溯源与执法取证辅助"],
    body: `<div class="case-gallery">
            <div class="case-gallery-head"><span>关键界面</span><em>点击放大 · 可左右切换</em></div>
<div class="shot" data-slug="sound" data-count="3" data-start="0">
              <img class="shot-img" alt="声源识别看板，深色界面显示声波频谱与识别结果" width="900" height="600" decoding="async" src="assets/img/sound/s1.webp?v=3">
              <img class="shot-img" alt="" aria-hidden="true">
              <button class="shot-nav prev" type="button" aria-label="上一张">‹</button>
              <button class="shot-nav next" type="button" aria-label="下一张">›</button>
              <span class="shot-count">1 / 3</span>
              <span class="shot-expand">点击放大</span>
            </div>
            <div class="thumbs" aria-label="界面缩略图"></div>
          </div>

          <section class="case-block">
            <h3><span>01</span>三个卡点</h3>
            <ul class="pains">
              <li><span class="pi">01</span><span><b>误报会摧毁信任。</b><span class="why">风雨、爆音、设备自噪都会触发，运维被喊几次白跑之后，就再也不看告警了。</span></span></li>
              <li><span class="pi">02</span><span><b>未知声源没有出口。</b><span class="why">模型只有有限的类别，遇到不认识的硬分类，等于给出一个错误结论。</span></span></li>
              <li><span class="pi">03</span><span><b>取证要求可追溯。</b><span class="why">处罚要有依据，"模型说是施工"这句话在执法场景里不成立。</span></span></li>
            </ul>
          </section>

          <section class="case-block">
            <h3><span>02</span>方案与取舍</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>决策点</th><th>当时的选项</th><th>选择与代价</th></tr></thead>
                <tbody>
                  <tr><td>模型来源</td><td>自研声学模型 / 迁移 YAMNet</td><td><span class="pick">选迁移 YAMNet</span>；放弃从零训练，把时间投在样本积累与后处理策略</td></tr>
                  <tr><td>阈值策略</td><td>单一高阈值（宁可漏）/ 单一低阈值（宁可误）</td><td><span class="pick">选双阈值 + 多帧确认</span>；代价是灵敏场景的响应变慢 1–2 个窗口</td></tr>
                  <tr><td>未知类别</td><td>强行归类 / 低置信度不分类</td><td><span class="pick">选不分类 + 人工复核池</span>；代价是短期需要人力，长期把复核变成训练样本</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>03</span>AI 技术栈</h3>
            <div class="stack">
              <div class="stack-node"><b>音频采集</b><em>监测终端原始音频</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>特征提取</b><em>声纹特征 / 频谱</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>分类模型</b><em>YAMNet 区分交通 / 施工 / 社会生活</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>后处理</b><em>置信度阈值 + 多帧确认</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>兜底</b><em>人工复核池 → 样本回流 → 工单闭环</em></div>
            </div>
            <p class="stack-note">模型只输出概率与候选类别；"多大把握才敢报警""连续几帧才认""哪些必须人工看"——这三条是产品规则，不是算法参数。</p>
          </section>

          <section class="case-block">
            <h3><span>04</span>模型与策略迭代</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>版本</th><th>评测暴露的问题</th><th>改动</th><th>结果</th></tr></thead>
                <tbody>
                  <tr><td>v1 单帧阈值</td><td>风雨、爆音被识别为施工噪声</td><td>引入多帧确认，要求连续命中才判定</td><td>偶发误报下降，告警可信</td></tr>
                  <tr><td>v2 双阈值</td><td>高置信直接报、低置信丢弃，中间地带全丢</td><td>低置信改为"不分类 + 转复核"，不硬给结论</td><td>未知声源有出口，避免错误结论</td></tr>
                  <tr><td>v3 复核回流</td><td>复核只在当次生效，模型不再进步</td><td>复核结果结构化入库，作为下一轮样本</td><td>准确率 ≥85%，并可持续</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>05</span>结果与验证</h3>
            <ul class="results">
              <li><b>≥ 85%</b><span>声源分类准确率</span><small>口径：固定评测集上的分类准确率</small></li>
              <li><b>3 类</b><span>可识别噪声类型</span><small>交通 / 施工 / 社会生活</small></li>
              <li><b>小时 → 分钟</b><span>溯源耗时</span><small>口径：人工听审改为模型初筛 + 复核</small></li>
              <li><b>1 个池</b><span>人工复核入口</span><small>未知声源与低置信统一进池</small></li>
            </ul>
          </section>`
  },
  "yunshang": {
    kicker: "深度案例 04 · B2B2C 电商与履约 · 纳思达",
    title: "云商 B2B2C 电商平台",
    verdict: "让一笔 B 端交易从下单到开票只有一个可信来源——订单状态驱动凭证，而不是人追着单据跑。",
    meta: ["2021.6 – 2022.5", "产品经理", "F 端品牌商 · B 端企业客户与政企 · C 端用户", "2021 年交易额 2.6 亿元"],
    body: `<div class="case-gallery">
            <div class="case-gallery-head"><span>关键界面</span><em>点击放大 · 可左右切换</em></div>
<div class="shot is-wide" data-slug="yunshang" data-count="5" data-start="0">
              <img class="shot-img" alt="订单管理流程图：政采下单、云商建单、招商分配、服务商发货、开票与签收" width="1324" height="737" loading="lazy" decoding="async" src="assets/img/yunshang/s1.webp?v=3">
              <img class="shot-img" alt="" aria-hidden="true">
              <button class="shot-nav prev" type="button" aria-label="上一张">‹</button>
              <button class="shot-nav next" type="button" aria-label="下一张">›</button>
              <span class="shot-count">1 / 5</span>
              <span class="shot-expand">点击放大</span>
            </div>
            <div class="thumbs" aria-label="界面缩略图"></div>
            <p class="shallow-note">前两张是当时画的业务流程图（订单主线、商品上下架），后三张是零售中心、批发中心与政采品目映射的实际界面。</p>
          </div>

          <section class="case-block">
            <h3><span>01</span>三个卡点</h3>
            <ul class="pains">
              <li><span class="pi">01</span><span><b>三端各一套，同一笔交易对不上。</b>商品、订单、库存、财务各在自己的系统里，<span class="why">账户与商品编码不互通，出了差异只能人肉回溯，年流水超 3.5 亿仍靠人工核对。</span></span></li>
              <li><span class="pi">02</span><span><b>对账靠线下 Excel。</b>财务按单据人工匹配回款与发票，<span class="why">差异定位不到原始单据，申诉靠截图和电话。</span></span></li>
              <li><span class="pi">03</span><span><b>商品上架靠人一条条搬。</b>选型、找素材、本地化、上架，<span class="why">量一大就排队，商品组的时间全消耗在重复操作上。</span></span></li>
            </ul>
          </section>

          <section class="case-block">
            <h3><span>02</span>方案与取舍</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>决策点</th><th>当时的选项</th><th>选择与代价</th></tr></thead>
                <tbody>
                  <tr><td>平台范围</td><td>做品类齐全的 B 端商城 / 围绕自营供应链与政企客户做闭环</td><td><span class="pick">选后者</span>；放弃 SKU 广度，换交易—履约—财务三域打通</td></tr>
                  <tr><td>交易规则</td><td>所有客户一套价 / 协议价与账期 + 多角色审批</td><td><span class="pick">选协议价 + 账期额度 + 审批流</span>；代价是规则复杂度陡增，必须把额度校验与审批节点设计清楚</td></tr>
                  <tr><td>凭证生成</td><td>财务手工录入 / 订单状态跃迁触发 SAP 凭证</td><td><span class="pick">选自动触发</span>；前提是先统一商品主数据、客商档案与科目映射，否则自动生成的是错误凭证</td></tr>
                  <tr><td>上架方式</td><td>继续人工 / RPA 流程机器人</td><td><span class="pick">选 RPA</span>；规则明确的环节全自动，素材缺失、类目冲突转人工兜底</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>03</span>系统与自动化链路</h3>
            <div class="stack">
              <div class="stack-node"><b>三端入口</b><em>F 端品牌商 / B 端企业客户 / C 端用户</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>订单状态机</b><em>下单 → 扣库存 → 付款 → 发货 → 收货 → 开票</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>主数据与映射</b><em>商品编码、客商档案、科目映射统一口径</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>凭证触发</b><em>关键状态跃迁自动生成会计凭证</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>对账工作台</b><em>按单据自动匹配回款与发票，差异到原始单</em></div>
            </div>
            <p class="stack-note">商品上架另有一条外挂链路：RPA 串联「选型 → 素材本地化 → 批量上架」，规则明确的全自动、异常转人工，提效 5 人/天。</p>
          </section>

          <section class="case-block">
            <h3><span>04</span>迭代过程</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>版本</th><th>暴露的问题</th><th>改动</th><th>结果</th></tr></thead>
                <tbody>
                  <tr><td>v1 单端商城</td><td>B 端客户下单仍要线下确认价格与账期</td><td>补协议价 / 阶梯价、账期额度校验与多角色审批流</td><td>企业客户可自助下单，审批留痕</td></tr>
                  <tr><td>v2 订单主线</td><td>订单状态与财务凭证脱节，开票靠人催</td><td>把下单到开票定义为状态机，在收款、发货、开票三个跃迁点触发凭证</td><td>凭证自动化，三流（业务/资金/票据）对齐</td></tr>
                  <tr><td>v3 对账与上架</td><td>对账仍靠 Excel；上架排队</td><td>建对账工作台（自动匹配 + 差异申诉闭环）；上架改 RPA</td><td>差异可定位到原始单据；上架提效 5 人/天</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>05</span>结果与验证</h3>
            <ul class="results">
              <li><b>2.6 亿元</b><span>2021 年平台销售额</span><small>口径：平台当年成交金额</small></li>
              <li><b>3.5 亿+</b><span>累计交易流水</span><small>口径：平台上线以来累计</small></li>
              <li><b>5 人/天</b><span>商品上架提效</span><small>口径：RPA 替代的人工工作量</small></li>
              <li><b>30% 以上</b><span>业务处理效率提升</span><small>口径：发票与付款联动上线后</small></li>
            </ul>
          </section>`
  },

  "wardrobe": {
    kicker: "个人项目 · AI 应用 · 2026",
    title: "AI 衣橱 · 端侧抠图与搭配",
    verdict: "抠图、分类、搭配全在手机上跑：不花 API 钱，照片也不出手机。",
    meta: ["个人项目 · 独立完成", "0 → 1，已自用", "端侧模型 + 规则搭配"],
    body: `
          <section class="case-block">
            <h3><span>01</span>三个卡点</h3>
            <ul class="pains">
              <li><span class="pi">01</span><span><b>云 API 一用就烧钱。</b>抠一张图一次调用，衣橱用得越久越贵；而且衣服照片要出手机——<span class="why">这两条让我从一开始就不想走云端。</span></span></li>
              <li><span class="pi">02</span><span><b>抠不干净，衣橱就会越用越乱。</b>平铺的褶皱、背景的杂物、人像照里一次好几件，切错一次就要手动返工，<span class="why">用户第三次就放弃了。</span></span></li>
              <li><span class="pi">03</span><span><b>搭配很容易变成“随机抽三件”。</b>只给结果不给理由，用户不会信；<span class="why">天气、场合、配色，至少得有一样说得清。</span></span></li>
            </ul>
          </section>

          <section class="case-block">
            <h3><span>02</span>方案与取舍</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>决策点</th><th>当时的选项</th><th>选择与代价</th></tr></thead>
                <tbody>
                  <tr><td>推理位置</td><td>云 API / 端侧 WASM</td><td><span class="pick">选端侧</span>；放弃大模型的上限，换 0 调用费 + 照片不出手机</td></tr>
                  <tr><td>抠图方案</td><td>单一模型 / 快慢双轨</td><td><span class="pick">选双轨</span>：L0 泛洪先出结果（55ms），质量不过关再跑 L1 ISNet（约 2.9s），都不行就回退原图；放弃“每张都抠到最好”</td></tr>
                  <tr><td>单品分类</td><td>模型自动分类 / 主色 + 人工确认</td><td><span class="pick">选后者</span>；放弃全自动，避免衣橱越用越乱</td></tr>
                  <tr><td>搭配策略</td><td>模型生成 / 规则 + 天气</td><td><span class="pick">选规则</span>；放弃“AI 感”，换一句能解释的话（“25°、阴，中午偏热”）</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>03</span>技术链路</h3>
            <div class="stack">
              <div class="stack-node"><b>拍照 / 相册</b><em>平铺或挂拍，也支持人像穿搭照</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>端侧分割</b><em>512×512 输入，WASM 本地推理</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node is-core"><b>质量门槛</b><em>透明占比 / 边缘残留 / 四边色差</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>入库</b><em>品类 + 主色 + 原图</em></div>
              <div class="stack-arrow">›</div>
              <div class="stack-node"><b>搭配</b><em>天气 · 场合 · 配色规则</em></div>
            </div>
            <p class="stack-note">门槛不是我拍脑袋定的：实测里 L0 贴边残留 14.3% 的图基本都要回退，L1 透明占比到 72% 才敢入库——质量不过就回退原图，宁可丑一点也不要错。</p>
          </section>

          <section class="case-block">
            <h3><span>04</span>迭代过程</h3>
            <div class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th>版本</th><th>暴露的问题</th><th>改动</th><th>结果</th></tr></thead>
                <tbody>
                  <tr><td>v1 云端抠图</td><td>每张图都要计费，照片还得上传</td><td>改成端侧 WASM 推理</td><td>0 调用费，照片不出手机</td></tr>
                  <tr><td>v2 只跑 L0</td><td>55ms 很快，但浅色衣服贴边残留高</td><td>加 L1 ISNet 双轨 + 质量门槛 + 回退原图</td><td>快的仍快，难的有兜底</td></tr>
                  <tr><td>v3 只有衣柜</td><td>抠完就结束，还是不知道穿什么</td><td>加天气 / 场合 / 配色规则、“换一套”、穿搭展示</td><td>每天打开就有一套能穿的</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="case-block">
            <h3><span>05</span>结果与验证</h3>
            <ul class="results">
              <li><b>0 次</b><span>云调用</span><small>口径：抠图与分类全部端侧完成</small></li>
              <li><b>55ms / 2.9s</b><span>两档抠图延迟</span><small>口径：512px 输入，L0 泛洪 / L1 ISNet</small></li>
              <li><b>72%</b><span>L1 透明占比</span><small>口径：通过质量门槛的实测值</small></li>
              <li><b>7 件</b><span>自用衣橱单品</span><small>口径：当前入库数量，缺件也会提示</small></li>
            </ul>
          </section>
    `
  },
};