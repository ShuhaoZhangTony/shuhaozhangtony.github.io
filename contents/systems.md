# 并行执行、状态管理与推理系统

## 从流处理到多轮推理

在事务流中，两项操作能否并行取决于它们访问哪些数据。在多轮推理中，即使两个请求之间没有数据依赖，也可能因合批而相互等待。我们研究如何区分这两类等待，并根据运行时的负载选择执行方式。

- **执行优化**。MorphStream 分析操作间的时序、参数和逻辑依赖。SAGE 把检索、模型和工具调用组织成数据流图，让跨阶段的依赖关系可见。
- **状态优化**。GRACE 通过局部预留和重平衡减少动态图重构。BriskSeed 在复用历史搜索路径前检查其有效性，避免索引变化后沿用失效信息。
- **控制优化**。[MOStream（ICDM 2024）](contents/research_papers/2024/2024_mostream_icdm_2024.pdf) 根据数据流特征选择聚类算法组件。我们也研究如何利用 SAGE 的任务依赖和 GenNova 的运行信息，判断何时合批、何时让就绪请求先执行。

## 大模型推理系统

[大模型推理系统专题主页](llm-inference/) · [研究项目](llm-inference/#research) · [代表论文](llm-inference/#papers)

[华中科技大学张书豪课题组](team.html#research-group)自主研发的 [GenNova](https://gennova.sage.org.ai/) 是面向昇腾处理器的大模型推理引擎。我们也维护开源平台 [vLLM-HUST](https://vllm-hust.sage.org.ai/)，开展 vLLM 的硬件适配、插件集成与性能评测。

### BidKV · 显存受限时的请求调度

多个请求共享前缀时，暂停一个请求只能释放其他请求不再引用的缓存块。BidKV 估计实际可回收的容量，再根据执行进度和历史中断次数估计恢复代价，据此决定暂停哪个请求。

[SC26 议程](https://sc26.conference-program.com/presentation/?id=pap1108&sess=sess210)、[会议论文作者版](contents/research_papers/2026/2026_bidkv_sc_2026.pdf)与[中文期刊文章](https://www.zte.com.cn/china/about/magazine/zte-communications/2026/cn202604/specialtopic/cn202604002.html)。

[课题组与论文作者](team.html#bidkv) · [论文代码](https://github.com/CGCL-codes/BidKV) · [昇腾适配（存档）](https://github.com/vLLM-HUST/vllm-ascend-hust-bidkv)

### LatchMoE · 按需加载专家权重

混合专家模型的全部权重可能超过设备显存。LatchMoE 在主机内存中保存权重，在设备上复用固定地址的槽位。路由选中哪些专家，系统就检查哪些权重已经驻留，只搬运缺少的部分。

[课题组项目介绍](team.html#latchmoe) · [GPU 实现](https://github.com/Li-changwu/LatchMoE-GPU)

## 在研系统 · ECPA 与 StateAxis

### ECPA · 机制契约与组合

ECPA 研究推理系统扩展如何声明能力与依赖，如何完成接入验证、生命周期管理、冲突隔离和安全退出。它面向算子、缓存、调度和服务策略等不同扩展，目标是让机制的组合行为可检查、可复现。

[ECPA 研究仓库](https://github.com/intellistream/vllm-hust-ext-manager)

### StateAxis · 状态中心的原生推理引擎

StateAxis 研究如何统一管理推理状态的所有权、连续布局、访问路径、放置迁移与生命周期，使异构执行、信息复用和在线服务调控建立在一致的状态基础上。

## 推理工作流、外部记忆与动态检索

### SAGE · 编排与观测

SAGE 将检索、记忆访问、工具调用和模型推理表示为数据流中的算子。沿着算子之间的数据依赖，可以追踪一次请求在哪个阶段等待。

[公开代码](https://github.com/RIDE-Lab/SAGE) · [SAGE 论文（ICML 2026）](contents/research_papers/2026/2026_sage_icml_2026.pdf)

### Neuromem · 外部记忆生命周期

分解外部记忆的流式生命周期，研究写入、维护、检索与跨轮使用，为长期交互提供持续状态。

[Neuromem-Benchmark](https://github.com/RIDE-Lab/neuromem-bench) · [Neuromem 论文（ICML 2026）](contents/research_papers/2026/2026_neuromem_icml_2026.pdf)

### FlowRAG · 动态检索器更新

研究 RAG 场景中动态检索器的持续学习，使检索能力随数据演化，为后续推理提供相关上下文。

[FlowRAG 论文（WWW 2026）](contents/research_papers/2026/2026_flowrag_www_2026.pdf)

### StreamFP · 流式数据选择

通过指纹引导的数据选择提高流学习效率，关注持续到来的数据中哪些样本值得用于更新，为数据维护与学习环节提供方法。

[StreamFP 论文（WWW 2026）](contents/research_papers/2026/2026_streamfp_www_2026.pdf)

### GRACE · 动态图维护

降低动态图处理系统中的重构成本，优化持续更新下的数据结构维护，为变化中的图数据提供系统能力。

[GRACE 论文（ICDE 2026）](contents/research_papers/2026/2026_grace_icde_2026.pdf)

### CANDOR-Bench · 动态检索评测

评测动态开放数据流下的内存连续近似最近邻检索，关注写入、检索质量和更新效率之间的权衡。它为持续数据组件提供评测依据，与引擎吞吐和延迟评测共同构成系统验证的不同侧面。

[CANDOR-Bench 论文（SIGMOD 2026）](contents/research_papers/2026/2026_candor_bench_sigmod_2026.pdf)

### BriskSeed · 持续检索中的历史复用

**ICDE 2027 Research First Round 已接收。** 持续插入与删除会使 ANNS 搜索辅助信息失效。BriskSeed 将历史成功搜索结果保存为轻量 seeds，结合按效用管理的两层存储、精确键与签名检索、轻量接受和回退策略，在线加速动态搜索。

[完整题录与研究摘要](contents/research_papers/2027/2027_briskseed_icde_2027.md)

## 应用与实验

[教师数字分身](https://twin.sage.org.ai/) 用于研究多轮问答中的推理性能、状态更新成本和检索质量。欢迎通过 [邮件](mailto:shuhao_zhang@hust.edu.cn) 讨论应用负载与国产算力上的实验合作。

## 共享状态的并发、迁移与恢复

### Spacker · 分布式流处理的状态迁移

将迁移规划与执行解耦，分别控制迁移顺序、推进粒度与副本策略。在 Flink 中统一这些机制，研究时延峰值、迁移完成时间和稳态开销之间的取舍。

[Spacker 论文（ICDCS 2025）](contents/research_papers/2025/2025_spacker_icdcs_2025.pdf)

### RTSFaaS · 有状态 Serverless 工作流

合作研究结合访问亲和性、对象租约与依赖图，通过单边 RDMA 减少远程协调，并维持事务执行约束。

[论文与报告（USENIX ATC 2025）](https://www.usenix.org/conference/atc25/presentation/zhao-jianjun)

### MorphStream

- 面向事务型流处理的系统原型，围绕动态负载下的调度、执行与故障恢复展开。
- 源代码：[GitHub](https://github.com/DataSysResearch/MorphStream)
- 代表性论文：[MorphStream (SIGMOD 2023)](contents/research_papers/2023/2023_morphstream_sigmod_2023.pdf), [MorphStream Demo (ICDE 2024)](contents/research_papers/2024/2024_morphstream_icde_demo_2024.pdf), [MorphStream (TKDE 2025)](contents/research_papers/2025/2025_morphstream_tkde.pdf)

## 硬件感知执行与流处理

### BriskStream

- 面向共享内存多核与 NUMA 架构的流处理平台，围绕执行计划优化与硬件感知调度进行系统设计。
- 源代码：[GitHub](https://github.com/Xtra-Computing/briskstream)
- 代表性论文：[BriskStream (SIGMOD 2019)](contents/research_papers/2019/2019_briskstream.pdf)

### CStream

- 面向 IoT 与边缘设备的流数据压缩系统，关注在非对称多核约束下同时平衡吞吐、时延与能耗。
- 源代码：[GitHub](https://github.com/DataSysResearch/CStream)
- 代表性论文：[CStream (ICDE 2023)](contents/research_papers/2023/2023_cstream_icde.pdf), [CStream (TKDE 2024)](contents/research_papers/2024/2024_cstream_tkde_2024.pdf)

### FineStream

- 面向 CPU-GPU 集成架构的流处理系统，重点探索细粒度 CPU/GPU 协同调度与窗口计算优化。
- 代表性论文：[FineStream (USENIX ATC 2020)](contents/research_papers/2020/2020_finestream.pdf), [FineStream MQ (TPDS 2021)](contents/research_papers/2021/2021_tpds_finestream_paper_0224v1.pdf)

### OmniDB

- 面向并行 CPU/GPU 架构的可移植查询处理原型，通过 kernel-adapter 设计降低跨硬件适配成本。
- 代表性论文：[OmniDB (VLDB 2013)](contents/research_papers/2013/2013_omnidb_vldb_2013.pdf)

### MOTTO

- 面向复杂事件处理的多查询优化器，围绕查询分解、共享与转换降低冗余计算。
- 代表性论文：[MOTTO (ICDE 2017)](contents/research_papers/2017/2017_motto.pdf)

### OpenMLDB Online Interval Join

- 面向机器学习数据库 OpenMLDB 的在线 interval join 优化工作，聚焦现代多核处理器上的并行执行与算法选择。
- 代表性论文：[OpenMLDB OIJ (ICDE 2023)](contents/research_papers/2023/2023_openmldb_icde_2023.pdf)

## 延伸阅读

[完整论文档案](publications.html) · [研究架构](index.html#research) · [团队与合作](index.html#team)
