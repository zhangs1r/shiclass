window.SHICLASS_DATA = {
  featuredCollectionId: "seminar-series",
  groups: [
    {
      id: "seminars",
      kind: "研讨会",
      title: "施老师大课堂 · 研讨会系列",
      emoji: "🎓",
      description: "施凌老师研讨会系列课程，涵盖 Kalman Filter 理论、演讲技巧、学术规范等内容。按时间顺序排列，从入门到深入。",
      meta: ["KF 系列", "演讲技巧", "学术规范"]
    }
  ],
  collections: [
    {
      id: "yang-xicheng",
      groupId: "seminars",
      kind: "特邀分享",
      title: "图像算法在安防行业的应用",
      subtitle: "杨熙丞 · 特邀分享",
      description: "特邀杨熙丞分享图像算法在安防行业中的实际应用案例与技术经验。",
      quickOpen: "lessons/0000-图像算法安防应用.html",
      meta: ["1 节课", "~30 分钟", "安防 / 图像算法"]
    },
    {
      id: "series-1-2",
      groupId: "seminars",
      kind: "研讨会系列",
      title: "系列 1-2：研究共同体与学术规范",
      subtitle: "研讨会系列 1-2",
      description: "第 0001-0002 课。研究共同体的构建方法、组内学术规范与职业习惯。",
      quickOpen: "lessons/0001-研究共同体方向地图.html",
      meta: ["2 节课", "~90 分钟", "学术规范"]
    },
    {
      id: "series-3-speech",
      groupId: "seminars",
      kind: "研讨会系列",
      title: "系列 3：演讲技巧与学术表达",
      subtitle: "研讨会系列 3",
      description: "第 0003 课。如何做好学术演讲？从结构设计到表达技巧。",
      quickOpen: "lessons/0003-演讲技巧学术表达.html",
      meta: ["1 节课", "~45 分钟", "演讲技巧"]
    },
    {
      id: "kf-series-4-5",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L1-L2：矩阵基础与状态空间",
      subtitle: "Kalman Filter 入门系列 (L1-L2)",
      description: "第 0004-0005 课（KF L1-L2），已拆分为 4 节。矩阵特征值、SVD、正定性、矩阵求逆引理、状态空间模型与协方差传播，打下 KF 数学基础。",
      quickOpen: "lessons/0004-KF-L1-矩阵特征值.html",
      meta: ["4 节", "~3 小时", "矩阵理论 / 状态空间"]
    },
    {
      id: "kf-series-l5",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L5：贝叶斯估计与 Bayes Rule",
      subtitle: "Kalman Filter 贝叶斯基础 (L5)",
      description: "新增第 KF L5 课。贝叶斯估计入门——Bayes Rule、先验/似然/后验、Romeo & Juliet 经典例子。填补 L4（可观性）到 L6（MAP/MMSE）之间的理论桥梁。",
      quickOpen: "lessons/KF-L5-贝叶斯估计与BayesRule.html",
      meta: ["1 课", "~60 分钟", "贝叶斯估计"]
    },
    {
      id: "kf-series-6-7",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L3-L4：系统理论与能控可观",
      subtitle: "Kalman Filter 系统基础 (L3-L4)",
      description: "第 0006-0007 课（KF L3-L4）。二次型优化、系统稳定性、能控性、最小能量控制、PBH、可观性。",
      quickOpen: "lessons/0006-KF-L3-二次型优化.html",
      meta: ["2 节", "~3 小时", "系统理论 / 能控性"]
    },
    {
      id: "kf-series-9-11",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L6-L9：估计理论与最小二乘",
      subtitle: "Kalman Filter 进阶系列 (L6-L9)",
      description: "第 0008-0011 课。MAP、MMSE、最大似然、最小二乘与内积空间。",
      quickOpen: "lessons/0008-KF-L6-MAP-MMSE.html",
      meta: ["4 节课", "~4 小时", "估计理论 / 最小二乘"]
    },
    {
      id: "kf-series-10-13",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L10-L13：投影定理与递归估计",
      subtitle: "Kalman Filter 核心系列 (L10-L13)",
      description: "第 0012-0015 课。投影定理、LMMSE、正交原理、Gram-Schmidt、新息过程、递归估计。",
      quickOpen: "lessons/0012-KF-L10-投影定理.html",
      meta: ["4 节课", "~4 小时", "投影定理 / 递归估计"]
    },
    {
      id: "kf-series-14",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L14：Kalman Filter 模型与测量更新",
      subtitle: "Kalman Filter 正式推导 (2 节)",
      description: "第 0016 课（双节）。系统模型、基本假设、估计符号体系、新息、Kalman Gain、测量更新。",
      quickOpen: "lessons/0016-KF-L14-KalmanFilter-1.html",
      meta: ["2 节", "~90 分钟", "Kalman Filter / 测量更新"]
    },
    {
      id: "kf-series-15",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L15：新息过程、Kalman 增益与后验协方差",
      subtitle: "Kalman Filter 测量更新推导 (2 节)",
      description: "第 0017-0018 课。新息定义与正交性证明、新息协方差、Kalman 增益、后验协方差更新公式的几何推导。",
      quickOpen: "lessons/0017-KF-L15-新息过程.html",
      meta: ["2 节", "~60 分钟", "新息过程 / Kalman 增益"]
    },
    {
      id: "kf-series-16",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L16：时间更新、固定增益与传感器融合",
      subtitle: "Kalman Filter 时间更新与融合 (2 节)",
      description: "第 0019-0020 课。时间更新投影法证明、协方差收敛性、固定增益估计器、信息形式 KF 与即插即用融合。",
      quickOpen: "lessons/0019-KF-L16-时间更新.html",
      meta: ["2 节", "~60 分钟", "时间更新 / 传感器融合"]
    },
    {
      id: "kf-series-17",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L17：MMSE 等价性与增益优化三种方法",
      subtitle: "Kalman Filter 概率法与优化法 (2 节)",
      description: "第 0021-0022 课。条件高斯定理、MMSE=LMMSE 证明、控制输入与分离原理、优化法与 Completion of Squares、三种方法对比。",
      quickOpen: "lessons/0021-KF-L17-条件高斯与MMSE.html",
      meta: ["2 节", "~60 分钟", "MMSE / 增益优化"]
    },
    {
      id: "special-bit",
      groupId: "seminars",
      kind: "特邀分享",
      title: "北理工分享：生成式模型驱动具身智能",
      subtitle: "许佳玉 · 特邀分享",
      description: "第 0023 课。北京理工大学许佳玉特邀分享——DDPM、Flow Matching、MinFlow 与 IMF 在机器人动作生成中的演进。基于 SRT 如实记录。",
      quickOpen: "lessons/0023-北理工-扩散模型基础.html",
      meta: ["1 节课", "~30 分钟", "具身智能 / 生成式"]
    },
    {
      id: "special-e2map",
      groupId: "seminars",
      kind: "组内分享",
      title: "E2Map：经验-情绪地图与自反式导航",
      subtitle: "张健强 · 组内分享（2 节）",
      description: "第 0025-0026 课。E2Map——导航地图进化、三层架构、经验场与情绪场公式、自反式导航代价函数与实验。",
      quickOpen: "lessons/0025-E2Map-架构与经验场.html",
      meta: ["2 节课", "~60 分钟", "情绪地图 / 导航"]
    },
    {
      id: "kf-series-18",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L18：动态规划入门与 Bellman 方程",
      subtitle: "Kalman Filter 延伸系列 (2 节)",
      description: "第 0027-0028 课。动态规划（DP）入门——离散时间动态系统、7-11 库存控制例子、策略与 Bellman 方程推导。",
      quickOpen: "lessons/0027-KF-L18-动态规划基础.html",
      meta: ["2 节课", "~60 分钟", "动态规划 / Bellman"]
    },
    {
      id: "kf-series-19",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L19：最优性原理、DP 算法与维度灾难",
      subtitle: "Kalman Filter 延伸系列 (2 节)",
      description: "第 0029-0030 课。动态规划理论深化——Bellman 最优性原理形式化证明、海盗分钻石经典案例（向后归纳）、DP 算法反向递推、维度灾难与应对。",
      quickOpen: "lessons/0029-KF-L19-最优性原理.html",
      meta: ["2 节课", "~60 分钟", "最优性原理 / 维度灾难"]
    },
    {
      id: "kf-series-20",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L20：线性二次型调节器（LQR）",
      subtitle: "Kalman Filter 延伸系列 (2 节)",
      description: "第 0031-0032 课。LQR 问题建模与 DP 求解——配方法、离散时间 Riccati 方程、稳态 LQR、能控能观性条件，以及 LQR 与 Kalman Filter 的对偶性。",
      quickOpen: "lessons/0031-KF-L20-LQR-1.html",
      meta: ["2 节课", "~60 分钟", "LQR / Riccati / 对偶性"]
    },
    {
      id: "shares",
      groupId: "seminars",
      kind: "分享",
      title: "组内/北理工分享",
      subtitle: "系列 26-27",
      description: "第 0033-0034 课。组外同学分享信念传播与概率图模型，陈奕航分享 L-GAIL 移动机器人端到端导航。",
      quickOpen: "lessons/0033-北理工分享-信念传播.html",
      meta: ["2 节课", "~120 分钟", "信念传播 / L-GAIL / 端到端导航"]
    },
    {
      id: "kf-series-21",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L21：Riccati 方程收敛性与稳态增益理论",
      subtitle: "Kalman Filter 延伸系列 (2 节)",
      description: "第 0035-0036 课。证明 Riccati 逆向递推的收敛定理——能控能观条件下 P_k 收敛到 ARE 唯一正定解、闭环 A+BL 稳定，以及 LQR 与 KF 的对偶性。",
      quickOpen: "lessons/0035-KF-L21-Riccati收敛-1.html",
      meta: ["2 节课", "~60 分钟", "Riccati / 收敛性 / 对偶性"]
    },
    {
      id: "kf-series-22",
      groupId: "seminars",
      kind: "KF 系列",
      title: "KF L22：Riccati 收敛定理收官——正定性与唯一性",
      subtitle: "Kalman Filter 延伸系列 (2 节)",
      description: "第 0037-0038 课。收敛定理五步证明的收官——等式②（闭环能量衰减）、S3 能观性+反证法证 P 严格正定、S4 夹逼定理推广到任意初值 P_0≥0、S5 唯一性，以及五步方法清单总复盘。",
      quickOpen: "lessons/0037-KF-L22-Riccati收敛-1.html",
      meta: ["2 节课", "~60 分钟", "正定性 / 夹逼定理 / 唯一性"]
    },
    {
      id: "shares-30-31",
      groupId: "seminars",
      kind: "分享",
      title: "北理工分享 & 组内分享（系列 30-31）",
      subtitle: "系列 30-31",
      description: "第 0039-0042 课。吴一昊分享单目 VIO 快速初始化（T-RO 2026 一维代价近似），徐臻分享隐私保护分布式状态估计（改进 Paillier 密码系统）。",
      quickOpen: "lessons/0039-北理工分享-VIO初始化-1.html",
      meta: ["4 节课", "~140 分钟", "VIO 初始化 / 隐私保护 / 状态估计"]
    },
    {
      id: "shares-32",
      groupId: "seminars",
      kind: "分享",
      title: "北理工分享（系列 32）——鲁棒机器人里程计",
      subtitle: "系列 32",
      description: "第 0043-0044 课。仲崇毅分享 Super Odometry 2.0（CMU）：面向严重退化的分层自适应里程计——四类退化问题、自适应特征/方向/引擎选择、学习式惯性里程计与 2966m 四足综合实验。",
      quickOpen: "lessons/0043-北理工分享-鲁棒里程计-1.html",
      meta: ["2 节课", "~70 分钟", "退化鲁棒性 / 分层自适应 / 惯性学习"]
    },
    {
      id: "shares-33",
      groupId: "seminars",
      kind: "分享",
      title: "组内分享（系列 33）——随机事件触发估计",
      subtitle: "系列 33",
      description: "第 0045-0046 课。曾畅分享 IEEE TCNS 2025 论文：丢包链路下智能传感器的随机事件触发状态估计——2 的 τ 次方条路径上的精确高斯混合、闭式误差协方差，以及存储有限 / 高丢包 / 无 ACK 三种工程扩展。",
      quickOpen: "lessons/0045-组内分享-曾畅-随机事件触发估计-1.html",
      meta: ["2 节课", "~70 分钟", "事件触发 / 高斯混合 / 马尔可夫链"]
    },
    {
      id: "shares-34",
      groupId: "seminars",
      kind: "分享",
      title: "北理工分享（系列 34）——世界模型下的机器人操作",
      subtitle: "系列 34",
      description: "第 0047-0048 课。曲家玉分享 JEPA 系列世界模型路线：从像素重建到表征预测（I-JEPA / V-JEPA）、动作条件化与 MPC 规划（V-JEPA 2 / 2-AC / 2.1），以及跨机器人动力学建模 RoboJEPA 的四轴 RoPE、双损失与 scaling law。",
      quickOpen: "lessons/0047-北理工分享-世界模型与JEPA-1.html",
      meta: ["2 节课", "~80 分钟", "JEPA / 世界模型 / 机器人操作"]
    },
    {
      id: "shares-35",
      groupId: "seminars",
      kind: "分享",
      title: "组内分享（系列 35）——动态场景图的变化跟踪",
      subtitle: "系列 35",
      description: "第 0049-0050 课。黄辖分享 IEEE RA-L 2025 论文 Lost & Found：用 Aria 眼镜的第一视角观测跟踪 3D 动态场景图里的物体变化——Mask3D 实例分割 + Spot-Compose 抽屉检测建图，手物接触 + 8+8 帧前瞻窗口判定交互起止（式 1），CoTracker2 + RANSAC-PnP 解旋转、手锚解平移（式 2-4），96 段真机录制上 6.02 cm / 7.79°，6.95 FPS。",
      quickOpen: "lessons/0049-组内分享-黄辖-动态场景图变化跟踪-1.html",
      meta: ["2 节课", "~75 分钟", "动态场景图 / 手物交互 / 位姿跟踪"]
    },
    {
      id: "shares-36",
      groupId: "seminars",
      kind: "分享",
      title: "北理工分享（系列 36）——一次示教，多机执行",
      subtitle: "系列 36",
      description: "第 0051-0052 课。北理工分享 IEEE T-RO 工作 Demonstrate once, execute on many：把运动学约束提前到策略生成之前。7DoF 腕部分离拆成 4R 位置链 + 3R 球形腕，固定冗余角 qR 得到一族等效 3R 子链；det J(q)=0 与关节限位把关节空间切成 aspect，再按奇异分支拓扑分成六类非尖点结构。每个 aspect 内学一个关节空间动力系统（不是逐点复现轨迹），近边界时走 track-cycle 而不是停下。认证执行：离线 det J 分析 407 ms，在线 track-cycle 计算 702 μs。真机用 Neura Maira M / KUKA iiwa 7 / Duatic DynaArm 各自解析自己的边界，复现同一条装配线任务。",
      quickOpen: "lessons/0051-北理工分享-运动学智能跨机器人技能迁移-1.html",
      meta: ["2 节课", "~85 分钟", "运动学智能 / aspect / 认证执行"]
    },
    {
      id: "shares-37",
      groupId: "seminars",
      kind: "分享",
      title: "组内分享（系列 37）——隐私保护云端 MPC",
      subtitle: "系列 37",
      description: "第 0053-0054 课。钱李翔分享 Automatica 171 (2025) 111939（Zhang / Li / Wang / Li）：用仿射掩码把状态、输入连同整套模型一起换坐标，云端只看到 x̄、ū 与 f̄、ḡ。P-2 与 P-1 同解（Lemma 1，两边代价只差一个与决策无关的常数 ϱ），隐私性由候选集「基数无穷 + 直径无穷」两条构造性证明撑起；输出反馈把 y、x、u 三者同时做到 ∞-多样性（Theorem 2）。四旋翼算例累积代价 1.1091×10⁴、平均 0.0499 ms，对比同态加密的 2.9260 / 69.97 ms。作者自认三条边界：保护不了极点零点、未考虑不确定性、依赖变换参数保密。",
      quickOpen: "lessons/0053-组内分享-钱李翔-云端MPC隐私保护-1.html",
      meta: ["2 节课", "~85 分钟", "仿射掩码 / 隐私度量 / 云控 MPC"]
    }
  ],
    lessons: [
    {
      id: "0000-图像算法安防应用",
      collectionId: "yang-xicheng",
      path: "lessons/0000-图像算法安防应用.html",
      title: "杨熙丞：图像算法在安防行业的应用",
      subtitle: "荧光抓拍、车窗增强、算法部署全流程与校招建议",
      duration: "30 min",
      tags: ["图像算法", "安防"]
    },
    {
      id: "0001-研究共同体方向地图",
      collectionId: "series-1-2",
      path: "lessons/0001-研究共同体方向地图.html",
      title: "研究共同体与方向地图",
      subtitle: "从海关检测到SLAM——统一的状态估计主线",
      duration: "30 min",
      tags: ["学术规范"]
    },
    {
      id: "0002-学术规范职业习惯",
      collectionId: "series-1-2",
      path: "lessons/0002-学术规范职业习惯.html",
      title: "组规、学术规范与职业习惯",
      subtitle: "学术诚信、投稿规范、守时与邮件礼仪",
      duration: "30 min",
      tags: ["学术规范"]
    },
    {
      id: "0003-演讲技巧学术表达",
      collectionId: "series-3-speech",
      path: "lessons/0003-演讲技巧学术表达.html",
      title: "演讲技巧与学术表达",
      subtitle: "Verbal/Vocal/Visual三要素与演讲结构设计",
      duration: "30 min",
      tags: ["演讲技巧"]
    },
    {
      id: "0004-KF-L1-矩阵特征值",
      collectionId: "kf-series-4-5",
      path: "lessons/0004-KF-L1-矩阵特征值.html",
      title: "KF L1：矩阵特征值、SVD与正定性",
      subtitle: "特征值几何意义、SVD分解、正定矩阵判据与Cholesky",
      duration: "45 min",
      tags: ["线性代数", "KF基础"]
    },
    {
      id: "0005a-KF-L2-矩阵求逆引理",
      collectionId: "kf-series-4-5",
      path: "lessons/0005a-KF-L2-矩阵求逆引理.html",
      title: "KF L2(上)：矩阵求逆引理",
      subtitle: "MIL标准形式、三步推导、几何直觉与KF用途预告",
      duration: "30 min",
      tags: ["线性代数", "KF基础"]
    },
    {
      id: "0005b-KF-L2-状态空间协方差",
      collectionId: "kf-series-4-5",
      path: "lessons/0005b-KF-L2-状态空间协方差.html",
      title: "KF L2(下)：状态空间与协方差",
      subtitle: "2D车辆建模、协方差矩阵、线性变换传播",
      duration: "30 min",
      tags: ["线性代数", "KF基础"]
    },
    {
      id: "0006-KF-L3-二次型优化",
      collectionId: "kf-series-6-7",
      path: "lessons/0006-KF-L3-二次型优化.html",
      title: "KF L3：二次型优化、稳定性与能控性",
      subtitle: "二次型优化、特征值稳定性、能控性矩阵",
      duration: "45 min",
      tags: ["KF基础", "能控性"]
    },
    {
      id: "0007-KF-L4-最小能量控制",
      collectionId: "kf-series-6-7",
      path: "lessons/0007-KF-L4-最小能量控制.html",
      title: "KF L4：最小能量控制、PBH与可观性",
      subtitle: "最小能量控制、PBH判据、系统可观性",
      duration: "45 min",
      tags: ["控制理论", "可观性"]
    },
    {
      id: "KF-L5-贝叶斯估计",
      collectionId: "kf-series-l5",
      path: "lessons/KF-L5-贝叶斯估计与BayesRule.html",
      title: "KF L5：贝叶斯估计与 Bayes Rule",
      subtitle: "先验/似然/后验、Bayes Rule、Romeo & Juliet经典例子",
      duration: "45 min",
      tags: ["估计理论"]
    },
    {
      id: "0008-KF-L6-MAP-MMSE",
      collectionId: "kf-series-9-11",
      path: "lessons/0008-KF-L6-MAP-MMSE.html",
      title: "KF L6：MAP、MMSE与假设检验",
      subtitle: "后验→点估计、MAP、MMSE、假设检验",
      duration: "45 min",
      tags: ["估计理论"]
    },
    {
      id: "0009-KF-L7-非贝叶斯估计",
      collectionId: "kf-series-9-11",
      path: "lessons/0009-KF-L7-非贝叶斯估计.html",
      title: "KF L7：非贝叶斯估计与最大似然",
      subtitle: "非贝叶斯框架、ML估计、MAP vs ML",
      duration: "45 min",
      tags: ["估计理论"]
    },
    {
      id: "0010-KF-L8-最小二乘正规方程",
      collectionId: "kf-series-9-11",
      path: "lessons/0010-KF-L8-最小二乘正规方程.html",
      title: "KF L8：最小二乘与正规方程",
      subtitle: "硬币ML、列空间、正规方程推导",
      duration: "45 min",
      tags: ["最小二乘"]
    },
    {
      id: "0011-KF-L9-最小二乘几何",
      collectionId: "kf-series-9-11",
      path: "lessons/0011-KF-L9-最小二乘几何.html",
      title: "KF L9：最小二乘几何与内积空间",
      subtitle: "正规方程投影解释、内积空间概念",
      duration: "45 min",
      tags: ["最小二乘"]
    },
    {
      id: "0012-KF-L10-投影定理",
      collectionId: "kf-series-9-11",
      path: "lessons/0012-KF-L10-投影定理.html",
      title: "KF L10：投影定理与随机最小二乘",
      subtitle: "投影定理证明、正交性、从MMSE到LMMSE",
      duration: "45 min",
      tags: ["投影定理"]
    },
    {
      id: "0013-KF-L11-LMMSE正交原理",
      collectionId: "kf-series-9-11",
      path: "lessons/0013-KF-L11-LMMSE正交原理.html",
      title: "KF L11：LMMSE与正交原理",
      subtitle: "线性估计器、正规方程、正交原理",
      duration: "45 min",
      tags: ["LMMSE"]
    },
    {
      id: "0014-KF-L12-LMMSE例子",
      collectionId: "kf-series-9-11",
      path: "lessons/0014-KF-L12-LMMSE例子.html",
      title: "KF L12：LMMSE例子与Gram-Schmidt",
      subtitle: "LMMSE典型例子、Gram-Schmidt正交化",
      duration: "45 min",
      tags: ["LMMSE"]
    },
    {
      id: "0015-KF-L13-递归估计",
      collectionId: "kf-series-9-11",
      path: "lessons/0015-KF-L13-递归估计.html",
      title: "KF L13：递归估计与新息过程",
      subtitle: "计算瓶颈、新息过程、递归估计形式",
      duration: "45 min",
      tags: ["递归估计"]
    },
    {
      id: "0016-KF-L14-KalmanFilter-1",
      collectionId: "kf-series-14",
      path: "lessons/0016-KF-L14-KalmanFilter-1.html",
      title: "KF L14(1/2)：系统模型与假设体系",
      subtitle: "KF系统模型、基本假设与符号体系",
      duration: "45 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0016-KF-L14-KalmanFilter-2",
      collectionId: "kf-series-14",
      path: "lessons/0016-KF-L14-KalmanFilter-2.html",
      title: "KF L14(2/2)：新息与Kalman增益推导",
      subtitle: "新息、Kalman Gain、状态/协方差更新",
      duration: "45 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0017-KF-L15-新息过程",
      collectionId: "kf-series-15",
      path: "lessons/0017-KF-L15-新息过程.html",
      title: "KF L15(1/2)：新息过程与正交性",
      subtitle: "新息定义、正交性证明、新息协方差",
      duration: "30 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0018-KF-L15-后验协方差更新",
      collectionId: "kf-series-15",
      path: "lessons/0018-KF-L15-后验协方差更新.html",
      title: "KF L15(2/2)：后验协方差完整推导",
      subtitle: "五个测量更新等式逐条几何证明",
      duration: "30 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0019-KF-L16-时间更新",
      collectionId: "kf-series-16",
      path: "lessons/0019-KF-L16-时间更新.html",
      title: "KF L16(1/2)：时间更新与收敛性",
      subtitle: "Time Update投影法证明、协方差收敛性",
      duration: "30 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0020-KF-L16-固定增益与传感器融合",
      collectionId: "kf-series-16",
      path: "lessons/0020-KF-L16-固定增益与传感器融合.html",
      title: "KF L16(2/2)：固定增益与传感器融合",
      subtitle: "固定增益估计器、信息形式KF、即插即用",
      duration: "30 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0021-KF-L17-条件高斯与MMSE",
      collectionId: "kf-series-17",
      path: "lessons/0021-KF-L17-条件高斯与MMSE.html",
      title: "KF L17(1/2)：条件高斯与MMSE",
      subtitle: "条件高斯定理、MMSE=LMMSE、分离原理",
      duration: "30 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0022-KF-L17-增益优化方法",
      collectionId: "kf-series-17",
      path: "lessons/0022-KF-L17-增益优化方法.html",
      title: "KF L17(2/2)：增益优化三种方法对比",
      subtitle: "Completion of Squares、三视角对比",
      duration: "30 min",
      tags: ["Kalman Filter"]
    },
    {
      id: "0023-北理工-扩散模型基础",
      collectionId: "special-bit",
      path: "lessons/0023-北理工-扩散模型基础.html",
      title: "北理工：生成式模型驱动具身智能",
      subtitle: "许佳玉 · BC局限性、DDPM、Flow Matching、MinFlow与IMF",
      duration: "30 min",
      tags: ["生成式", "具身智能"]
    },
    {
      id: "0025-E2Map-架构与经验场",
      collectionId: "special-e2map",
      path: "lessons/0025-E2Map-架构与经验场.html",
      title: "E2Map(1/2)：架构与经验场",
      subtitle: "导航地图进化、三层架构、经验场数学模型",
      duration: "30 min",
      tags: ["情绪地图"]
    },
    {
      id: "0026-E2Map-情绪场与自反导航",
      collectionId: "special-e2map",
      path: "lessons/0026-E2Map-情绪场与自反导航.html",
      title: "E2Map(2/2)：情绪场与自反导航",
      subtitle: "情绪场构建、代价函数、实验分析",
      duration: "30 min",
      tags: ["情绪地图"]
    },
    {
      id: "0027-KF-L18-动态规划基础",
      collectionId: "kf-series-18",
      path: "lessons/0027-KF-L18-动态规划基础.html",
      title: "KF L18(1/2)：动态规划基础",
      subtitle: "DP三要素、7-11库存控制、开环vs闭环",
      duration: "30 min",
      tags: ["动态规划"]
    },
    {
      id: "0028-KF-L18-Bellman方程",
      collectionId: "kf-series-18",
      path: "lessons/0028-KF-L18-Bellman方程.html",
      title: "KF L18(2/2)：Bellman方程",
      subtitle: "策略形式化、最优性原理、DP求解流程",
      duration: "30 min",
      tags: ["动态规划"]
    },
    {
      id: "0029-KF-L19-最优性原理",
      collectionId: "kf-series-19",
      path: "lessons/0029-KF-L19-最优性原理.html",
      title: "KF L19(1/2)：最优性原理与海盗分钻石",
      subtitle: "最优性原理表述、向后归纳、海盗分钻石经典案例",
      duration: "30 min",
      tags: ["动态规划", "博弈论"]
    },
    {
      id: "0030-KF-L19-DP算法",
      collectionId: "kf-series-19",
      path: "lessons/0030-KF-L19-DP算法.html",
      title: "KF L19(2/2)：DP算法与维度灾难",
      subtitle: "DP算法递推、最优策略提取、维度灾难与应对",
      duration: "30 min",
      tags: ["动态规划", "DP算法"]
    },
    {
      id: "0031-KF-L20-LQR-1",
      collectionId: "kf-series-20",
      path: "lessons/0031-KF-L20-LQR-1.html",
      title: "KF L20(1/2)：LQR问题与DP求解",
      subtitle: "LQR问题建模、配方法、Riccati方程推导",
      duration: "30 min",
      tags: ["LQR", "最优控制"]
    },
    {
      id: "0032-KF-L20-LQR-2",
      collectionId: "kf-series-20",
      path: "lessons/0032-KF-L20-LQR-2.html",
      title: "KF L20(2/2)：稳态LQR与KF对偶性",
      subtitle: "稳态LQR、ARE、能控能观性、控制与估计的对偶",
      duration: "30 min",
      tags: ["LQR", "对偶性"]
    },
    {
      id: "0033",
      collectionId: "shares",
      path: "lessons/0033-北理工分享-信念传播.html",
      title: "信念传播与概率图模型",
      subtitle: "Belief Propagation · 成对MRF · Hammersley-Clifford定理",
      duration: "60 min",
      tags: ["信念传播", "概率图模型", "北理工分享"]
    },
    {
      id: "0034",
      collectionId: "shares",
      path: "lessons/0034-组内分享-陈奕航-L-GAIL动态导航.html",
      title: "L-GAIL：移动机器人动态环境导航",
      subtitle: "非对称Actor-Critic · GRU时序编码 · PPO-GAIL两阶段训练 · TurtleBot3零微调迁移",
      duration: "60 min",
      tags: ["L-GAIL", "移动机器人", "端到端导航", "组内分享"]
    },
    {
      id: "0035-KF-L21-Riccati收敛-1",
      collectionId: "kf-series-21",
      path: "lessons/0035-KF-L21-Riccati收敛-1.html",
      title: "KF L21(1/2)：Riccati 收敛定理与证明框架",
      subtitle: "收敛定理陈述、g(P) 算子、与 KF 的对偶性、五步证明路线图",
      duration: "30 min",
      tags: ["Riccati", "收敛定理", "对偶性"]
    },
    {
      id: "0036-KF-L21-Riccati收敛-2",
      collectionId: "kf-series-21",
      path: "lessons/0036-KF-L21-Riccati收敛-2.html",
      title: "KF L21(2/2)：S1 证明——单调性与有界性",
      subtitle: "辅助系统构造、最优代价 J*=x0'g^k(0)x0、单调性、能控性上界",
      duration: "30 min",
      tags: ["Riccati", "收敛证明", "单调有界"]
    },
    {
      id: "0037-KF-L22-Riccati收敛-1",
      collectionId: "kf-series-22",
      path: "lessons/0037-KF-L22-Riccati收敛-1.html",
      title: "KF L22(1/2)：等式②与 S3 证明——P 的正定性",
      subtitle: "闭环能量衰减等式②、能观性矩阵 M0、反证法证明 P≻0",
      duration: "30 min",
      tags: ["Riccati", "正定性", "能观性", "反证法"]
    },
    {
      id: "0038-KF-L22-Riccati收敛-2",
      collectionId: "kf-series-22",
      path: "lessons/0038-KF-L22-Riccati收敛-2.html",
      title: "KF L22(2/2)：S4 夹逼定理与 S5 唯一性",
      subtitle: "A1 终端权重单调、A2 稳态增益次优控制、Sandwich 定理、不动点唯一性、定理收官",
      duration: "30 min",
      tags: ["Riccati", "夹逼定理", "唯一性", "定理收官"]
    },
    {
      id: "0039",
      collectionId: "shares-30-31",
      path: "lessons/0039-北理工分享-VIO初始化-1.html",
      title: "VIO 初始化(1/2)：问题建模与尺度耦合误差",
      subtitle: "单目 VIO 初始化 · 尺度歧义 · 尺度耦合视觉误差 · LC-MVIO 建模",
      duration: "40 min",
      tags: ["VIO", "初始化", "状态估计", "北理工分享"]
    },
    {
      id: "0040",
      collectionId: "shares-30-31",
      path: "lessons/0040-北理工分享-VIO初始化-2.html",
      title: "VIO 初始化(2/2)：一维降维与正确性判别",
      subtitle: "Translation-only 降维 · QCQP-1C · 多模态正确性 · 卡方检验 · 无人机 0.5s 恢复",
      duration: "40 min",
      tags: ["VIO", "QCQP", "正确性检验", "北理工分享"]
    },
    {
      id: "0041",
      collectionId: "shares-30-31",
      path: "lessons/0041-组内分享-徐臻-隐私状态估计-1.html",
      title: "隐私保护分布式状态估计(1/2)：问题建模与 Paillier 密码基础",
      subtitle: "分布式信息滤波 · 窃听与 HBC 威胁 · Paillier 同态加密 · 编码与量化误差界",
      duration: "30 min",
      tags: ["隐私保护", "分布式估计", "Paillier", "组内分享"]
    },
    {
      id: "0042",
      collectionId: "shares-30-31",
      path: "lessons/0042-组内分享-徐臻-隐私状态估计-2.html",
      title: "隐私保护分布式状态估计(2/2)：融合协议与理论保证",
      subtitle: "CI 隐私融合 · 抗窃听定理 · Lyapunov 误差界 · 稳定性假设与实验",
      duration: "30 min",
      tags: ["隐私保护", "CI融合", "误差界", "组内分享"]
    },
    {
      id: "0043",
      collectionId: "shares-32",
      path: "lessons/0043-北理工分享-鲁棒里程计-1.html",
      title: "鲁棒机器人里程计(1/2)：问题建模与分层自适应框架",
      subtitle: "四类退化问题 · 估计主线与学习反馈双路径 · 视觉特征适应 · 方向适应",
      duration: "40 min",
      tags: ["鲁棒里程计", "退化环境", "分层自适应", "北理工分享"]
    },
    {
      id: "0044",
      collectionId: "shares-32",
      path: "lessons/0044-北理工分享-鲁棒里程计-2.html",
      title: "鲁棒机器人里程计(2/2)：模块管理、惯性学习与实验验证",
      subtitle: "引擎适应停用判据 · 在线 LoRA 闭环 · 四平台离线学习 · 2966m 综合实验",
      duration: "40 min",
      tags: ["惯性学习", "LoRA", "鲁棒性评估", "北理工分享"]
    },
    {
      id: "0045",
      collectionId: "shares-33",
      path: "lessons/0045-组内分享-曾畅-随机事件触发估计-1.html",
      title: "随机事件触发估计(1/2)：非高斯后验与精确协方差",
      subtitle: "两个开关 s_k 与 γ_k · 增量新息与保持时间 · 2^τ 条路径的高斯混合 · 定理 3.2 与证明骨架",
      duration: "40 min",
      tags: ["事件触发", "非高斯", "高斯混合", "组内分享"]
    },
    {
      id: "0046",
      collectionId: "shares-33",
      path: "lessons/0046-组内分享-曾畅-随机事件触发估计-2.html",
      title: "随机事件触发估计(2/2)：三种工程约束与仿真验证",
      subtitle: "滑动窗口 ℓ · 混合调度 HSS 与超时 ℏ · 无 ACK 的火山口分布 · 人工堰系统数值验证",
      duration: "35 min",
      tags: ["马尔可夫链", "火山口分布", "丢包", "组内分享"]
    },
    {
      id: "0047",
      collectionId: "shares-34",
      path: "lessons/0047-北理工分享-世界模型与JEPA-1.html",
      title: "世界模型下的机器人操作(1/2)：从像素重建到 JEPA 表征学习",
      subtitle: "策略与世界模型的分野 · 五类控制架构 · 像素重建 vs 表征预测 · I-JEPA 与 EMA 防坍塌 · V-JEPA 时空预测",
      duration: "40 min",
      tags: ["JEPA", "表征学习", "I-JEPA", "V-JEPA", "北理工分享"]
    },
    {
      id: "0048",
      collectionId: "shares-34",
      path: "lessons/0048-北理工分享-世界模型与RoboJEPA-2.html",
      title: "世界模型下的机器人操作(2/2)：动作条件化、MPC 规划与 RoboJEPA",
      subtitle: "V-JEPA 2 与 2-AC 双损失 · CEM-MPC 闭环 · V-JEPA 2.1 稠密监督 · 四轴 RoPE · scaling law 与真机结果",
      duration: "40 min",
      tags: ["V-JEPA 2", "MPC", "RoPE", "RoboJEPA", "北理工分享"]
    },
    {
      id: "0049",
      collectionId: "shares-35",
      path: "lessons/0049-组内分享-黄辖-动态场景图变化跟踪-1.html",
      title: "动态场景图的变化跟踪(1/2)：静态地图为什么会过期",
      subtitle: "Mask3D 实例分割 · Spot-Compose 抽屉检测 · 三类边 close to / part of / contains · 手物接触与 10 cm 判据 · 8+8 帧前瞻窗口 · 式 (1) 起止判定",
      duration: "40 min",
      tags: ["动态场景图", "实例分割", "手物交互", "事件检测", "组内分享"]
    },
    {
      id: "0050",
      collectionId: "shares-35",
      path: "lessons/0050-组内分享-黄辖-动态场景图变化跟踪-2.html",
      title: "动态场景图的变化跟踪(2/2)：手锚位姿、三张表与机器人可用性",
      subtitle: "3D 点投影为 query · CoTracker2 保身份 · RANSAC-PnP 解旋转 · 式 (2)(3)(4) 手锚平移 · 图关系更新 · Table I/II/III 与 6.95 FPS · Object Retrieval 与 Teach & Repeat",
      duration: "35 min",
      tags: ["CoTracker2", "PnP", "手锚", "位姿跟踪", "组内分享"]
    },
    {
      id: "0051",
      collectionId: "shares-36",
      path: "lessons/0051-北理工分享-运动学智能跨机器人技能迁移-1.html",
      title: "一次示教，多机执行(1/2)：运动学智能与关节空间的结构分析",
      subtitle: "LfD 与运动学智能的四行分野 · 7DoF 腕部分离 4R + 3R · 五个冗余角 qR 与两个失败值 · det J(q)=0 切出 aspect · 六类非尖点结构 · Track-cycle 五步",
      duration: "45 min",
      tags: ["运动学智能", "奇异性", "aspect", "Track-cycle", "北理工分享"]
    },
    {
      id: "0052",
      collectionId: "shares-36",
      path: "lessons/0052-北理工分享-运动学智能跨机器人技能迁移-2.html",
      title: "一次示教，多机执行(2/2)：关节空间动力系统与认证执行",
      subtitle: "工作空间 ḋ=g(x) → 关节空间 q̇=g(q) · A/B/C 三段认证执行与耗时表 · 类别 I-IV 非冗余迁移 · Neura/KUKA/DynaArm 装配线 · 有逆解 ≠ 有安全路径",
      duration: "40 min",
      tags: ["动力系统", "认证执行", "增量学习", "真机实验", "北理工分享"]
    },
    {
      id: "0053",
      collectionId: "shares-37",
      path: "lessons/0053-组内分享-钱李翔-云端MPC隐私保护-1.html",
      title: "隐私保护云端 MPC(1/2)：两类攻击者与仿射掩码的等价重构",
      subtitle: "算力缺口与 5G 的三条理由 · 同态加密 / 差分隐私 / 线性变换各差一格 · 窃听者与诚实但好奇的云 · P-1 与 P-2 · 掩码定义与六个系数配平 · Lemma 1 反证",
      duration: "45 min",
      tags: ["云控 MPC", "仿射掩码", "威胁模型", "Lemma 1", "组内分享"]
    },
    {
      id: "0054",
      collectionId: "shares-37",
      path: "lessons/0054-组内分享-钱李翔-云端MPC隐私保护-2.html",
      title: "隐私保护云端 MPC(2/2)：隐私度量的两条证明与四旋翼验证",
      subtitle: "候选集与直径 · 基数无穷（伪造 P′/t′）· 直径无穷（t 差无界）· 输出反馈与 Theorem 2 · 68 个实数 / 三方案对比 · 图六的未解问题 · 作者自认三条边界",
      duration: "40 min",
      tags: ["隐私度量", "∞-多样性", "输出反馈", "四旋翼", "组内分享"]
    },
  ]
};
